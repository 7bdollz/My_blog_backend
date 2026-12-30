import prisma from "../../lib/prisma.js";

const deleteCommentController = async (req, res, next) => {
  try {
    const comment = await prisma.comment.findUnique({ where: { id: req.params.id } });
    if (!comment) return res.status(404).json({ message: "Comment not found" });
    if (comment.authorId !== req.user.id && req.user.role !== "ADMIN") return res.status(403).json({ message: "Forbidden" });
    await prisma.comment.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (error) { next(error); }
};

export default deleteCommentController;
