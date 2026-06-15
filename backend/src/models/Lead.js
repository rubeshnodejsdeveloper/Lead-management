const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Lead = sequelize.define(
  "Lead",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    userId: {
        type: DataTypes.UUID,
        allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    company: {
      type: DataTypes.STRING
    },

    email: {
      type: DataTypes.STRING
    },

    phone: {
      type: DataTypes.STRING
    },

    source: {
      type: DataTypes.STRING
    },

    status: {
      type: DataTypes.ENUM(
        "New",
        "Contacted",
        "Qualified",
        "Won",
        "Lost"
      ),
      defaultValue: "New"
    },

    notes: {
      type: DataTypes.TEXT
    }
  },
  {
    tableName: "leads"
  }
);

module.exports = Lead;