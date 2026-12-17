export default function errorHandler(error, req, res, next) {
  if (error.name === 'ValidationError') {
    const errors = Object.fromEntries(
      Object.values(error.errors).map((item) => [
        item.path,
        item.name === 'CastError' ? `Invalid value for ${item.path}` : item.message,
      ])
    );
    return res.status(400).json({ message: 'Validation failed', errors });
  }

  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body is not valid JSON' });
  }

  console.error(error);
  res.status(500).json({ message: 'Something went wrong on the server' });
}
