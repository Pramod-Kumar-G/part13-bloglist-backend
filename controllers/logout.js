const { tokenExtractor } = require("../utils/middleware");

const router = require("express").Router();

router.delete("/", tokenExtractor, async (req, res) => {
  console.log(req.session);
  await req.session.destroy();
  res.send("Session removed successfully");
});

module.exports = router;
