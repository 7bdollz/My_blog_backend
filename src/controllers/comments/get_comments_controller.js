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
    if (req.query.threaded === "false") return res.json(comments);

    const byId = new Map(comments.map((comment) => [comment.id, { ...comment, replies: [] }]));
    const roots = [];
    for (const comment of byId.values()) {
      const parent = comment.parentId ? byId.get(comment.parentId) : null;
      if (parent) parent.replies.push(comment);
      else roots.push(comment);
    }
    res.json(roots);
  } catch (error) {
    next(error);
  }
};

export default getCommentsController;
