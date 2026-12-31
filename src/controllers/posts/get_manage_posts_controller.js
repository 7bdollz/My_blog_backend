import prisma from "../../lib/prisma.js";

const getManagePostsController = async (req, res, next) => {
  try {
    const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
    const pageSize = Math.min(Math.max(Number.parseInt(req.query.pageSize, 10) || 10, 1), 50);
    const status = ["DRAFT", "PUBLISHED", "ARCHIVED"].includes(req.query.status) ? req.query.status : undefined;
    const where = status ? { status } : {};
    const [posts, total] = await prisma.$transaction([
      prisma.post.findMany({
        where,
        skip: (page - 1) * pageSize,
        take: pageSize,
      orderBy: { updatedAt: "desc" },
      include: { author: { select: { id: true, username: true, name: true } }, _count: { select: { comments: true } } },
      }),
      prisma.post.count({ where }),
    ]);
    res.json({ data: posts, pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) } });
  } catch (error) { next(error); }
};

export default getManagePostsController;
