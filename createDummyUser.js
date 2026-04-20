const User = require("./models/User");

const createDummyUser = async () => {
  try {
    const isProd = process.env.NODE_ENV === "production";

    // agar production h -> alter
    // agar dev/test h -> force true
    await User.sync({
      force: !isProd,  // dev me true hoga, prod me false
      alter: isProd    // prod me alter hoga
    });

    console.log(`✅ User table synced! (Mode: ${isProd ? "Production - alter" : "Development - force"})`);

    // Dummy user sirf dev/test me add karein
    if (!isProd) {
      const user = await User.create({
        name: "Kunal",
        email: "kunal@example.com",
        password: "12345"
      });
      console.log("Dummy user added:", user.toJSON());
    }

  } catch (error) {
    console.error("❌ Error in syncing user:", error);
  }
};

createDummyUser();
