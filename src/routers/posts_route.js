import { Router } from "express";
import getPostsController from "../controllers/posts/get_posts_controller.js";
import getPostController from "../controllers/posts/get_post_controller.js";
import createPostController from "../controllers/posts/create_post_controller.js";
import updatePostController from "../controllers/posts/update_post_controller.js";
import deletePostController from "../controllers/posts/delete_post_controller.js";
import getManagePostsController from "../controllers/posts/get_manage_posts_controller.js";
import {
  optionalVerifyToken,
  requireAdmin,
  verifyToken,
} from "../middlewares/auth_middleware.js";

const postsRouter = Router();

postsRouter.get("/", getPostsController);
postsRouter.get("/manage", verifyToken, requireAdmin, getManagePostsController);
postsRouter.get("/:id", optionalVerifyToken, getPostController);
postsRouter.post("/", verifyToken, requireAdmin, createPostController);
postsRouter.put("/:id", verifyToken, requireAdmin, updatePostController);
postsRouter.delete("/:id", verifyToken, requireAdmin, deletePostController);

export default postsRouter;
