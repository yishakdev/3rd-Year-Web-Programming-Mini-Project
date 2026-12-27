function checkStudent(req, res, next) {
  if (req.session.user.role !== "student") {
    return res.status(403).send("Access denied. Students only.");
  }
  next();
}

module.exports = checkStudent;
