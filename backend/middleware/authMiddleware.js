const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { findUserById } = require("../services/userStore");

exports.authenticate = async (req, res, next) => {
  const authorization = req.headers.authorization;
  const token = authorization && authorization.startsWith("Bearer ")
    ? authorization.split(" ")[1]
    : null;

  if (!token) {
    return res.status(401).json({ message: "Authorization token missing." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await findUserById(decoded.id, User);

    if (!user) {
      return res.status(401).json({ message: "User not found." });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: "Invalid or expired token." });
  }
};

exports.protect = exports.authenticate;

exports.authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized." });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden." });
    }

    next();
  };
};
