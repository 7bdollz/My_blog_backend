const getCurrentUserController = (req, res) => {
  const { id, username, email, name, role } = req.user;
  res.json({ id, username, email, name, role });
};

export default getCurrentUserController;
