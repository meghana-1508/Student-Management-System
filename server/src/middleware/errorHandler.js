function errorHandler(error, _req, res, _next) {
  if (error.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed.",
      errors: Object.values(error.errors).map((item) => item.message),
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: "A student with this email already exists." });
  }

  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid student ID." });
  }

  console.error("API error:", error);
  res.status(500).json({ message: "An unexpected server error occurred." });
}

module.exports = errorHandler;
