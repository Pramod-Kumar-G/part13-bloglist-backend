const router = require("express").Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { User, ActiveSession } = require("../models");
const { SECRET } = require("../utils/config");

router.post("/", async (req, res) => {
  const user = await User.findOne({
    where: {
      username: req.body.username,
    },
  });
  if (!user) {
    return res.status(401).json({ error: "invalid username or password" });
  }
  const correctPassword = await bcrypt.compare(
    req.body.password,
    user.password,
  );
  if (!correctPassword) {
    return res.status(401).json({ error: "invalid username or password" });
  }
  const userForToken = {
    id: user.id,
    username: user.username,
  };
  const token = jwt.sign(userForToken, SECRET);

  await ActiveSession.create({ session: token });

  res.send({
    token,
    username: user.username,
    name: user.name,
  });
});

module.exports = router;
