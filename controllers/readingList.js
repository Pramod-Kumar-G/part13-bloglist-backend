const { ReadingList, Blog } = require("../models");
const { tokenExtractor } = require("../utils/middleware");

const router = require("express").Router();

router.post("/", tokenExtractor, async (req, res) => {
  const { userId, blogId } = req.body;
  if (!userId || !blogId) return res.send("user id or blog id is missing");
  if (userId !== req.user.id) {
    return res
      .status(401)
      .json({ error: "You are unauthorised to add the blog to reading list" });
  }
  const blog = await Blog.findByPk(blogId);
  if (!blog) {
    return res.status(404).json({ error: "blog not found" });
  }
  await ReadingList.create({ userId, blogId });
  res.send(`Successfully added ${blog.title} to reading list`);
});

module.exports = router;
