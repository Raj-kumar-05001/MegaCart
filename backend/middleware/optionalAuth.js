const jwt = require("jsonwebtoken");

const optionalAuth = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return next();

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired login session" });
  }
};

module.exports = optionalAuth;