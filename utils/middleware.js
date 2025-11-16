const { User } = require("../models");
const jwt = require("jsonwebtoken");
const { SECRET } = require("./config");

const tokenExtractor = async (req, res, next) => {
  const authorization = req.get("Authorization");
  if (!authorization || !authorization.toLowerCase().startsWith("bearer")) {
    return res.status(401).json({ error: "No token provided" });
  }

  const decodedToken = jwt.verify(authorization.substring(7), SECRET);
  const user = await User.findByPk(decodedToken.id);
  if (!user) return res.status(401).json({ message: "User no longer exists" });
  req.user = user;
  next();
};

const errorHandler = (error, _req, res, _next) => {
  if (error.name === "SequelizeValidationError") {
    res.status(400).json({ error: error.errors.map((error) => error.message) });
  }
  res.status(400).json(error);
};

module.exports = {
  tokenExtractor,
  errorHandler,
};
