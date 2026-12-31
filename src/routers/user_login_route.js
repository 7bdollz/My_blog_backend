import { Router } from "express";
import userLoginController from "../controllers/user_login_controller.js";

const userLoginRouter = Router();
userLoginRouter.post("/login", userLoginController);

export default userLoginRouter;
