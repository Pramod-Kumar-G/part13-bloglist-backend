const { User, Blog, ReadingList } = require("../models");
const bcrypt = require("bcrypt");
const { tokenExtractor } = require("../utils/middleware");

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

router.get("/", async (_req, res) => {
  const users = await User.findAll({
    include: {
      model: Blog,
      attributes: { exclude: ["userId"] },
    },
    attributes: { exclude: ["password"] },
  });
  res.json(users);
});

router.get("/:id", async (req, res) => {
  let where = {};
  if (req.query.read) {
    where.read = req.query.read === "true";
    console.log(where);
  }
  const user = await User.findByPk(req.params.id, {
    attributes: { exclude: ["password"] },
    include: [
      {
        model: Blog,
        attributes: { exclude: ["userId"] },
      },
      {
        model: Blog,
        as: "readings",
        attributes: { exclude: ["userId"] },
        through: {
          attributes: ["read", "id"],
          where,
        },
      },
    ],
  });
  if (user) {
    res.json(user);
  } else {
    res.status(404).end();
  }
});

router.put("/:username", tokenExtractor, async (req, res) => {
  const user = req.user;
  user.username = req.params.username;
  user.save();
  res.send("Username changed successfully");
});

module.exports = router;
