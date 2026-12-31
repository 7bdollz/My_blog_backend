import prisma from "../../lib/prisma.js";

const updateCommentController = async (req, res, next) => {
  try {
    const comment = await prisma.comment.findUnique({ where: { id: req.params.id } });
    if (!comment) return res.status(404).json({ message: "Comment not found" });
    if (comment.authorId !== req.user.id) return res.status(403).json({ message: "Only the comment author can edit it" });
    const updatedComment = await prisma.comment.update({ where: { id: req.params.id }, data: { content: req.body.content } });
    res.json(updatedComment);
  } catch (error) { next(error); }
};

export default updateCommentController;
