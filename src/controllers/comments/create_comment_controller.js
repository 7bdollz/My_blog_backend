import prisma from "../../lib/prisma.js";

const createCommentController = async (req, res, next) => {
  try {
    const comment = await prisma.comment.create({
      data: { content: req.body.content, postId: req.params.postId, authorId: req.user.id, parentId: req.body.parentId || null, status: "APPROVED" },
      include: {
        author: { select: { id: true, username: true, name: true } },
      },
    });
    res.status(201).json(comment);
  } catch (error) { next(error); }
};

export default createCommentController;
