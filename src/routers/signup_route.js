import { Router } from "express";
import signupController from "../controllers/signup_controller.js";
import signupValidator from "../validator/signup_validator.js";
const signupRouter = Router();

signupRouter.post("/", signupValidator, signupController);

export default signupRouter;
