const { Model, DataTypes } = require("sequelize");
const { sequelize } = require("../utils/db");

class ActiveSession extends Model {}

ActiveSession.init(
  {
    session: {
      type: DataTypes.TEXT,
      primaryKey: true,
    },
  },
  {
    sequelize,
    underscored: true,
    timestamps: false,
    modelName: "activeSession",
  },
);

module.exports = ActiveSession;
