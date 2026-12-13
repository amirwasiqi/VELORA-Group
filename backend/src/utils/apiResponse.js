export function success(res, data = null, message = 'Success', statusCode = 200) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}

export function created(res, data = null, message = 'Created successfully') {
  return success(res, data, message, 201);
}

export function error(res, message = 'An error occurred', statusCode = 500, errors = null) {
  const body = {
    success: false,
    message,
  };
  if (errors) {
    body.errors = errors;
  }
  return res.status(statusCode).json(body);
}

export function notFound(res, message = 'Resource not found') {
  return error(res, message, 404);
}

export function unauthorized(res, message = 'Unauthorized') {
  return error(res, message, 401);
}

export function forbidden(res, message = 'Forbidden') {
  return error(res, message, 403);
}

export function badRequest(res, message = 'Bad request', errors = null) {
  return error(res, message, 400, errors);
}

export function conflict(res, message = 'Conflict') {
  return error(res, message, 409);
}
