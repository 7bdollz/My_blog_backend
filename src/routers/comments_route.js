import { Router } from "express";
import getCommentsController from "../controllers/comments/get_comments_controller.js";
import createCommentController from "../controllers/comments/create_comment_controller.js";
import updateCommentController from "../controllers/comments/update_comment_controller.js";
import deleteCommentController from "../controllers/comments/delete_comment_controller.js";
import { verifyToken, requireAdmin } from "../middlewares/auth_middleware.js";
import getManageCommentsController from "../controllers/comments/get_manage_comments_controller.js";
import updateCommentStatusController from "../controllers/comments/update_comment_status_controller.js";

const commentsRouter = Router();

commentsRouter.get("/post/:postId", getCommentsController);
commentsRouter.post("/post/:postId", verifyToken, createCommentController);
commentsRouter.put("/:id", verifyToken, updateCommentController);
commentsRouter.delete("/:id", verifyToken, deleteCommentController);
commentsRouter.get("/manage", verifyToken, requireAdmin, getManageCommentsController);
commentsRouter.patch("/:id/status", verifyToken, requireAdmin, updateCommentStatusController);

export default commentsRouter;
