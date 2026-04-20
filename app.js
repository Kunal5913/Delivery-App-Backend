const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

// Database (sequelize + models)
const db = require("./models");

// Routes
const jobRoutes = require("./routes/job.routes");
const driverRoutes = require("./routes/driver.routes");
const chatRoutes = require("./routes/chat.routes");
const vehicleRoutes = require("./routes/vehicle.routes");
const jobRatingRoutes = require("./routes/jobRating.routes");
const userRoutes = require("./routes/user.routes");
const authRoutes = require("./routes/auth.routes");
const notificationRoutes = require('./routes/notification.routes');


const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/api/chat', chatRoutes);

// ✅ API Routes
app.use("/api/jobs", jobRoutes);
app.use("/api/drivers", driverRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/vehicle", vehicleRoutes);
app.use("/api/ratings", jobRatingRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use('/api/notifications', notificationRoutes);




// ✅ Health check route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// ✅ Error handling middleware
app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err);
  res.status(500).json({ error: "Server error", details: err.message });
});

// ✅ Sync DB and start server
const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await db.sequelize.sync({ alter: true }); // alter = dev mode
    console.log("✅ Database synced");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Startup error:", err.message);
    process.exit(1);
  }
})();

module.exports = app;
