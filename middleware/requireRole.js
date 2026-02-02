
const requireRole = (neededRole) => {
  const roles = ["user", "editor", "admin"]; 

  return (req, res, next) => {
    const userRole = req.user?.role;
    console.log('User trying to access:', req.user);

    if (
      !userRole ||
      roles.indexOf(userRole) < roles.indexOf(neededRole)
    ) {
      return res.status(403).json({ message: "You don't have permission!" });
    }

    next();
  };
};

module.exports = requireRole;
