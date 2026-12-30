import { Router } from "express";
import getCurrentUserController from "../controllers/auth/get_current_user_controller.js";
import logoutController from "../controllers/auth/logout_controller.js";
import { verifyToken } from "../middlewares/auth_middleware.js";

const authRouter = Router();

authRouter.get("/me", verifyToken, getCurrentUserController);
authRouter.post("/logout", logoutController);

export default authRouter;
