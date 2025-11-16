const router = require("express").Router();
const { tokenExtractor } = require("../utils/middleware");

const { Blog, User } = require("../models");
const { Op } = require("sequelize");

router.get("/", async (req, res) => {
  const { search } = req.query;
  const where = search
    ? {
        [Op.or]: [
          { title: { [Op.iLike]: `%${search}%` } },
          { author: { [Op.iLike]: `%${search}%` } },
        ],
      }
    : {};
  const blogs = await Blog.findAll({
    attributes: { exclude: ["userId"] },
    include: {
      model: User,
      attributes: ["name"],
    },
    where,
    order: [["likes", "DESC"]],
  });
  res.json(blogs);
});

router.post("/", tokenExtractor, async (req, res) => {
  const blog = await Blog.create({ ...req.body, userId: req.user.id });
  res.json(blog);
});

router.put("/:id", async (req, res) => {
  const blog = await Blog.findByPk(req.params.id);
  if (blog) {
    blog.likes += 1;
    blog.save();
    return res.json({ likes: blog.likes });
  }
  return res.status(404).json("No Blog found");
});

router.delete("/:id", tokenExtractor, async (req, res) => {
  const blog = await Blog.findOne({
    where: { id: req.params.id },
  });
  if (!blog) {
    return res.status(404).json("No Blog found");
  }
  if (blog.userId !== req.user.id) {
    return res.status(401).json({ error: "Unauthorized to delete the blog" });
  }
  await blog.destroy();
  res.json("Blog deleted");
});

module.exports = router;
