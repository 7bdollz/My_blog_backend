import { Router } from "express";
import getCommentsController from "../controllers/comments/get_comments_controller.js";
import createCommentController from "../controllers/comments/create_comment_controller.js";
import updateCommentController from "../controllers/comments/update_comment_controller.js";
import deleteCommentController from "../controllers/comments/delete_comment_controller.js";
import { verifyToken } from "../middlewares/auth_middleware.js";

const commentsRouter = Router();

commentsRouter.get("/post/:postId", getCommentsController);
commentsRouter.post("/post/:postId", verifyToken, createCommentController);
commentsRouter.put("/:id", verifyToken, updateCommentController);
commentsRouter.delete("/:id", verifyToken, deleteCommentController);

export default commentsRouter;
