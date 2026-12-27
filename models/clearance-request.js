"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class ClearanceRequest extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      ClearanceRequest.belongsTo(models.User, {
        foreignKey: "student_id",
        as: "student",
      });
    }
  }
  ClearanceRequest.init(
    {
      student_id: DataTypes.INTEGER,
      reason: DataTypes.STRING,
      status: DataTypes.ENUM("pending", "approved", "rejected"),
      submittedAt: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "ClearanceRequest",
    },
  );
  return ClearanceRequest;
};
