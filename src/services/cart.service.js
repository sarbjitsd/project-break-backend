import prisma from "../config/database.js";

async function getOrCreateActiveCart(userId) {
  let cart = await prisma.cart.findFirst({
    where: { userId, status: "ACTIVE" },
    include: { items: { include: { product: true } } },
  });

  if (!cart) {
    cart = await prisma.cart.create({
      data: { userId, status: "ACTIVE" },
      include: { items: { include: { product: true } } },
    });
  }

  return cart;
}

export async function getCart(userId) {
  return getOrCreateActiveCart(userId);
}

export async function addItemToCart(userId, { productId, quantity = 1 }) {
  const product = await prisma.product.findUnique({ where: { id: Number(productId) } });
  if (!product) {
    const err = new Error("Producto no encontrado");
    err.status = 404;
    throw err;
  }

  const cart = await getOrCreateActiveCart(userId);

  const existingItem = cart.items.find((item) => item.productId === Number(productId));

  if (existingItem) {
    await prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: existingItem.quantity + Number(quantity) },
    });
  } else {
    await prisma.cartItem.create({
      data: { cartId: cart.id, productId: Number(productId), quantity: Number(quantity) },
    });
  }

  return getOrCreateActiveCart(userId);
}

export async function removeItemFromCart(userId, itemId) {
  const cart = await getOrCreateActiveCart(userId);

  const item = cart.items.find((i) => i.id === Number(itemId));
  if (!item) {
    const err = new Error("Item no encontrado en el carrito");
    err.status = 404;
    throw err;
  }

  await prisma.cartItem.delete({ where: { id: Number(itemId) } });

  return getOrCreateActiveCart(userId);
}

export async function checkout(userId) {
  const cart = await getOrCreateActiveCart(userId);

  if (cart.items.length === 0) {
    const err = new Error("El carrito está vacío");
    err.status = 400;
    throw err;
  }

  const total = cart.items.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0
  );

  const order = await prisma.$transaction(async (tx) => {
    const newOrder = await tx.order.create({
      data: {
        userId,
        total,
        status: "PENDING",
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price,
          })),
        },
      },
      include: { items: true },
    });

    await tx.cart.update({
      where: { id: cart.id },
      data: { status: "CHECKED_OUT" },
    });

    return newOrder;
  });

  return order;
}
