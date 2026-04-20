// server.js
const app = require("./src/app");
const dotenv = require("dotenv");
const { sequelize } = require("./src/config/database"); // DB connection
const models = require("./src/models"); 

dotenv.config();

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    // Test DB connection
    await sequelize.authenticate();
    console.log("✅ Database connected successfully.");

    // Sync all models
    await sequelize.sync({ alter: true }); // alter:true dev ke liye, prod me false + migrations
    console.log("✅ All models synced.");

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Unable to start server:", error);
    process.exit(1);
  }
})();
