require("dotenv").config();

const app = require("./app");

const sequelize =
require("./config/database");

const PORT =
process.env.PORT || 5000;

(async () => {

  try {

    await sequelize.authenticate();

    console.log(
      "Database Connected"
    );

    await sequelize.sync({
      alter: true
    });

    console.log(
      "Tables Synced"
    );

    app.listen(PORT, () => {

      console.log(
        `Server Running On ${PORT}`
      );

    });

  } catch (error) {

    console.log(error);

  }

})();