import prisma from "../lib/prisma.js";
import bcrypt from "bcryptjs";
import { validationResult } from "express-validator";

const signupController = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // Fix: validation failures must return a client-error status.
    return res.status(400).json({
      errors: errors.mapped(),
    });
  }
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    await prisma.user.create({
      data: {
        name: req.body.name,
        passwordHash: hashedPassword,
        username: req.body.username,
        email: req.body.email,
      },
    });
    return res.status(201).json({ message: "signup successful" });
  } catch (error) {
    return next(error);
  }
};

export default signupController;
