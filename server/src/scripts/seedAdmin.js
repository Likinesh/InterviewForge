/**
 * Admin Seed Script
 * Run: node src/scripts/seedAdmin.js
 * Creates the initial admin user if one doesn't exist.
 */
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const userModel = require("../models/user.model");

async function seedAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const email = process.env.ADMIN_SEED_EMAIL || "admin@interviewforge.com";
    const password = process.env.ADMIN_SEED_PASSWORD || "Admin@123";

    const existingAdmin = await userModel.findOne({ email });

    if (existingAdmin) {
      if (existingAdmin.role === "admin") {
        console.log(`⚠️  Admin user already exists: ${email}`);
      } else {
        existingAdmin.role = "admin";
        await existingAdmin.save();
        console.log(`✅ Promoted existing user to admin: ${email}`);
      }
    } else {
      const hash = await bcrypt.hash(password, 10);
      await userModel.create({
        username: "admin",
        email,
        password: hash,
        role: "admin",
        hasCompletedOnboarding: true,
      });
      console.log(`✅ Admin user created: ${email}`);
      console.log(`   Password: ${password}`);
      console.log(`   ⚠️  Change this password immediately after first login!`);
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("❌ Failed to seed admin:", error.message);
    process.exit(1);
  }
}

seedAdmin();
