function errorHandler(err, _req, res, _next) {
  const status = err.status || 500
  res.status(status).json({
    message: err.message || 'Internal server error',
    details: process.env.NODE_ENV === 'production' ? undefined : err.details,
  })
}

module.exports = { errorHandler }
