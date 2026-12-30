import { Router } from "express";
import getPostsController from "../controllers/posts/get_posts_controller.js";
import getPostController from "../controllers/posts/get_post_controller.js";
import createPostController from "../controllers/posts/create_post_controller.js";
import updatePostController from "../controllers/posts/update_post_controller.js";
import deletePostController from "../controllers/posts/delete_post_controller.js";
import { verifyAdmin, verifyToken } from "../middlewares/auth_middleware.js";

const postsRouter = Router();

postsRouter.get("/", getPostsController);
postsRouter.get("/:id", getPostController);
postsRouter.post("/", verifyToken, verifyAdmin, createPostController);
postsRouter.put("/:id", verifyToken, verifyAdmin, updatePostController);
postsRouter.delete("/:id", verifyToken, verifyAdmin, deletePostController);

export default postsRouter;
