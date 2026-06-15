const User = require("./User");
const Lead = require("./Lead");

User.hasMany(Lead, {
  foreignKey: "userId",
  as: "leads"
});

Lead.belongsTo(User, {
  foreignKey: "userId",
  as: "user"
});

module.exports = {
  User,
  Lead
};