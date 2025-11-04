const router = require("express").Router();

const { Blog } = require("../models");

router.get("/", async (req, res) => {
  const blogs = await Blog.findAll();
  res.json(blogs);
});

router.post("/", async (req, res) => {
  const blog = await Blog.create(req.body);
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

router.delete("/:id", async (req, res) => {
  const blog = await Blog.destroy({ where: { id: req.params.id } });
  if (blog == 0) {
    return res.status(404).json("No Blog found");
  }
  res.json("Blog deleted");
});

module.exports = router;
