function checkOfficer(req, res, next) {
  if (req.session.user.role !== "clearance_officer") {
    return res.status(403).send("Access denied. Clearance officers only.");
  }
  next();
}

module.exports = checkOfficer;
