import prisma from "../../lib/prisma.js";

const getManagePostsController = async (_req, res, next) => {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { updatedAt: "desc" },
      include: { author: { select: { id: true, username: true, name: true } }, _count: { select: { comments: true } } },
    });
    res.json(posts);
  } catch (error) { next(error); }
};

export default getManagePostsController;
