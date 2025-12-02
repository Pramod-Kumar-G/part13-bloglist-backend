const ActiveSession = require("./activeSession");
const Blog = require("./blog");
const ReadingList = require("./readingList");
const User = require("./user");

Blog.belongsTo(User);
User.hasMany(Blog);

Blog.belongsToMany(User, { through: ReadingList, as: "readers" });
User.belongsToMany(Blog, { through: ReadingList, as: "readings" });

module.exports = {
  Blog,
  User,
  ReadingList,
  ActiveSession,
};
