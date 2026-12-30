import prisma from "../../lib/prisma.js";

const getCommentsController = async (req, res, next) => {
  try {
    const comments = await prisma.comment.findMany({
      where: { postId: req.params.postId, status: "APPROVED" },
      orderBy: { createdAt: "desc" },
      include: {
        author: {
          select: { id: true, username: true, name: true, createdAt: true },
        },
      },
    });
    res.json(comments);
  } catch (error) {
    next(error);
  }
};

export default getCommentsController;
