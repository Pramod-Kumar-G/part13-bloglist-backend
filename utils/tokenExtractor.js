const { User } = require("../models");
const jwt = require("jsonwebtoken");
const { SECRET } = require("./config");

const tokenExtracter = async (req, res, next) => {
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

module.exports = tokenExtracter;
