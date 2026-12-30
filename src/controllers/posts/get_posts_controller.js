import prisma from "../../lib/prisma.js";

const getPostsController = async (req, res, next) => {
  try {
    const posts = await prisma.post.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { createdAt: "desc" },
      include: {
        author: { select: { id: true, username: true, name: true, createdAt: true } },
      },
    });

    res.json(posts);
  } catch (error) {
    next(error);
  }
};

export default getPostsController;
