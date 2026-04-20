const sequelize = require("./src/config/database"); // path check kar

sequelize.authenticate()
  .then(() => console.log("DB connected"))
  .catch(err => console.error("DB connection error:", err));
