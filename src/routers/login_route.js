import { Router } from "express";
import loginController from "../controllers/login_controller.js";

const loginRouter = Router();

loginRouter.post("/", loginController);

export default loginRouter;
