require("dotenv").config();
console.log("Starting DB connection test...");

const { Sequelize } = require("sequelize");




const sequelize = new Sequelize(
  process.env.DB_NAME,     // database name from .env
  process.env.DB_USER,     // username from .env
  process.env.DB_PASSWORD, // password from .env
  {
    host: process.env.DB_HOST,      // host from .env
    dialect: process.env.DB_DIALECT // dialect from .env
  }
);

// Test the connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully ✅");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

testConnection();

module.exports = sequelize;
