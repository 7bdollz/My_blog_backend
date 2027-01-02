import passport from "../configs/passport.js";
import jwt from "jsonwebtoken";

const loginController = (req, res, next) => {
  passport.authenticate("local", (error, user) => {
    if (error) {
      return next(error);
    }
    if (!user) {
      return res.status(401).json({ message: "Username or password is incorrect" });
    }
    if (user.role !== "ADMIN" || !user.isActive) {
      return res.status(403).json({ message: "This editor is restricted to administrators" });
    }
    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 60 * 60 * 1000,
    });
    res.json({ message: "login successful" });
  })(req, res, next);
};

export default loginController;
