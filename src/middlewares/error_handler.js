const errorHandler = (error, req, res, _next) => {
  console.error(error);

  if (res.headersSent) {
    return _next(error);
  }

  const status = Number.isInteger(error.statusCode)
    ? error.statusCode
    : Number.isInteger(error.status)
      ? error.status
      : error.code === "LIMIT_FILE_SIZE"
        ? 413
        : error.code === "LIMIT_UNEXPECTED_FILE"
          ? 400
          : 500;
  const message =
    status >= 500 ? "Something went wrong. Please try again." : error.message;

  // API responses should be JSON instead of rendering a view.
  return res.status(status).json({ message });
};

export default errorHandler;
