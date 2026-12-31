import prisma from "../../lib/prisma.js";

const validStatuses = new Set(["PENDING", "APPROVED", "SPAM", "REJECTED"]);

const updateCommentStatusController = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!validStatuses.has(status)) return res.status(400).json({ message: "Invalid comment status" });
    const comment = await prisma.comment.update({ where: { id: req.params.id }, data: { status } });
    res.json(comment);
  } catch (error) { next(error); }
};

export default updateCommentStatusController;
