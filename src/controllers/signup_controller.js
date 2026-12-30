import prisma from "../lib/prisma.js";
import bcrypt from "bcryptjs";
import { validationResult } from "express-validator";
import crypto from "crypto";

const codesMatch = (providedCode, configuredCode) => {
  if (!providedCode || !configuredCode) return false;
  const provided = Buffer.from(providedCode);
  const configured = Buffer.from(configuredCode);
  return provided.length === configured.length && crypto.timingSafeEqual(provided, configured);
};

const signupController = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // Fix: validation failures must return a client-error status.
    return res.status(400).json({
      errors: errors.mapped(),
    });
  }
  const { adminCode } = req.body;
  const hasAdminCode = Boolean(adminCode);
  if (hasAdminCode && !codesMatch(adminCode, process.env.ADMIN_SIGNUP_CODE)) {
    return res.status(403).json({ message: "Invalid admin signup code" });
  }
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    await prisma.user.create({
      data: {
        name: req.body.name,
        passwordHash: hashedPassword,
        username: req.body.username,
        email: req.body.email,
        role: hasAdminCode ? "ADMIN" : "READER",
      },
    });
    return res.status(201).json({ message: "signup successful" });
  } catch (error) {
    if (error.code === "P2002") {
      const field = error.meta?.target?.includes("email") ? "email" : "username";
      return res.status(409).json({
        message: `That ${field} is already in use. Please choose another one.`,
      });
    }
    return next(error);
  }
};

export default signupController;
