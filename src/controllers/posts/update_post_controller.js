import prisma from "../../lib/prisma.js";

const updatePostController = async (req, res, next) => {
  try {
    const { title, slug, excerpt, content, coverImageUrl, status } = req.body;

    const post = await prisma.post.update({
      where: { id: req.params.id },
      data: {
        title,
        slug,
        excerpt,
        content,
        coverImageUrl,
        status,
        publishedAt: status === "PUBLISHED" ? new Date() : null,
      },
    });

    res.json(post);
  } catch (error) {
    next(error);
  }
};

export default updatePostController;
