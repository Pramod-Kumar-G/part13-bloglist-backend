const express = require("express");
const { connectToDB } = require("./utils/db");
const blogRouter = require("./controllers/blogs");
const { PORT } = require("./utils/config");

const app = express();
app.use(express.json());

app.use("/api/blogs", blogRouter);

const start = async () => {
  await connectToDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

start();
