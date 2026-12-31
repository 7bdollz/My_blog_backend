import { Router } from "express";
import signupRouter from "./signup_route.js";
import loginRouter from "./login_route.js";
import postsRouter from "./posts_route.js";
import commentsRouter from "./comments_route.js";
import authRouter from "./auth_route.js";
import userLoginRouter from "./user_login_route.js";

const indexRouter = Router();

indexRouter.use("/signup", signupRouter);
indexRouter.use("/login", loginRouter);
indexRouter.use("/posts", postsRouter);
indexRouter.use("/comments", commentsRouter);
indexRouter.use("/auth", authRouter);
indexRouter.use("/users", userLoginRouter);

export default indexRouter;
