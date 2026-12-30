import prisma from "../../lib/prisma.js";

const createPostController = async (req, res, next) => {
  try {
    const { title, slug, excerpt, content, coverImageUrl, status } = req.body;

    const post = await prisma.post.create({
      data: {
        title,
        slug,
        excerpt,
        content,
        coverImageUrl,
        status,
        publishedAt: status === "PUBLISHED" ? new Date() : null,
        authorId: req.user.id,
      },
    });

    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
};

export default createPostController;
