import prisma from "../../lib/prisma.js";

const getManageCommentsController = async (req, res, next) => {
  try {
    const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
    const pageSize = Math.min(Math.max(Number.parseInt(req.query.pageSize, 10) || 10, 1), 50);
    const status = ["PENDING", "APPROVED", "REJECTED", "SPAM"].includes(req.query.status) ? req.query.status : undefined;
    const where = status ? { status } : {};
    const [comments, total] = await prisma.$transaction([
      prisma.comment.findMany({ where, skip: (page - 1) * pageSize, take: pageSize, orderBy: { createdAt: "desc" }, include: { author: { select: { id: true, username: true, name: true } }, post: { select: { id: true, title: true } } } }),
      prisma.comment.count({ where }),
    ]);
    res.json({ data: comments, pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) } });
  } catch (error) { next(error); }
};

export default getManageCommentsController;
