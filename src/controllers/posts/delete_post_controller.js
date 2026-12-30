import prisma from "../../lib/prisma.js";

const deletePostController = async (req, res, next) => {
  try {
    await prisma.post.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export default deletePostController;
