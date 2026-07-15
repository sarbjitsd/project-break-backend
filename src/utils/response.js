// Formato de respuesta consistente para que React siempre reciba la misma forma

export function ok(res, data, status = 200) {
  return res.status(status).json({ success: true, data });
}

export function created(res, data) {
  return ok(res, data, 201);
}

export function fail(res, message, status = 400, details = undefined) {
  return res.status(status).json({
    success: false,
    error: message,
    ...(details ? { details } : {}),
  });
}

// Envuelve un controller async y reenvía errores al errorHandler central
export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
