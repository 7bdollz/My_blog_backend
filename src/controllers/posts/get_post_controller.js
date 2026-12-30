import prisma from "../../lib/prisma.js";

const getPostController = async (req, res, next) => {
  try {
    const post = await prisma.post.findFirst({
      where: {
        id: req.params.id,
        ...(req.user?.role === "ADMIN" ? {} : { status: "PUBLISHED" }),
      },
      include: {
        author: {
          select: { id: true, username: true, name: true, createdAt: true },
        },
      },
    });

    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (error) {
    next(error);
  }
};

export default getPostController;
