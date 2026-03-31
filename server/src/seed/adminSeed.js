import bcrypt from "bcrypt";
import mongoose from "mongoose";
import "../config/env.js";
import User from "../models/userModel.js";

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB connected");

    const adminExists = await User.findOne({ role: "ADMIN" });

    if (adminExists) {
      console.log("Admin already exists");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

    await User.create({
      email: process.env.ADMIN_EMAIL,
      password: hashedPassword,
      role: "ADMIN",
      status: "ACTIVE",
    });

    console.log("Admin created successfully");
    process.exit(0);
  } catch (err) {
    console.error(" Admin seed failed", err);
    process.exit(1);
  }
};

run();
