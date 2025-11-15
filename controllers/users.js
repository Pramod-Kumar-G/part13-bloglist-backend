const { User, Blog } = require("../models");
const bcrypt = require("bcrypt");
const tokenExtracter = require("../utils/tokenExtractor");

const router = require("express").Router();

router.post("/", async (req, res) => {
  const { username, name, password } = req.body;
  const user = await User.findOne({ where: { username } });
  if (user) {
    return res.status(409).send("Username already exists");
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const result = await User.create({ username, name, password: passwordHash });
  res.json(result);
});

router.get("/", async (req, res) => {
  console.log(
    "------------------------------------------------------------------------------------------------------------------",
  );
  const users = await User.findAll({
    include: {
      model: Blog,
      attributes: { exclude: ["userId"] },
    },
  });
  res.json(users);
});

router.get("/:id", async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (user) {
    res.json(user);
  } else {
    res.status(404).end();
  }
});

router.put("/:username", tokenExtracter, async (req, res) => {
  const user = req.user;
  user.username = req.params.username;
  user.save();
  res.send("Username changed successfully");
});

module.exports = router;
