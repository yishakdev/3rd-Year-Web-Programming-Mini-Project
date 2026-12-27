const models = require("../models");
const bcrypt = require("bcrypt");

module.exports = {
  showAdminDashboard: async (req, res) => {
    const totalStudents = await models.User.count({
      where: { role: "student" },
    });

    const totalClearanceOfficers = await models.User.count({
      where: { role: "clearance_officer" },
    });

    const totalClearanceRequests = await models.ClearanceRequest.count();

    const totalPendingClearanceRequests = await models.ClearanceRequest.count({
      where: { status: "pending" },
    });

    const totalApprovedClearanceRequests = await models.ClearanceRequest.count({
      where: { status: "approved" },
    });

    const totalRejectedClearanceRequests = await models.ClearanceRequest.count({
      where: { status: "rejected" },
    });

    res.render("admin/dashboard", {
      user: req.session.user,
      totalStudents: totalStudents,
      totalClearanceOfficers: totalClearanceOfficers,
      totalClearanceRequests: totalClearanceRequests,
      totalPendingClearanceRequests: totalPendingClearanceRequests,
      totalApprovedClearanceRequests: totalApprovedClearanceRequests,
      totalRejectedClearanceRequests: totalRejectedClearanceRequests,
    });
  },
  showAdminStudentsPage: async (req, res) => {
    try {
      const students = await models.User.findAll({
        where: { role: "student" },
      });

      res.render("admin/students", {
        user: req.session.user,
        error: null,
        students: students,
      });
    } catch (error) {
      console.error("Error fetching students:", error);
      res.status(500).send("Internal Server Error");
    }
  },
  handleCreateStudentRequest: async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(422).render("admin/students", {
        user: req.session.user,
        students: [],
        error: "Name, email, and password are required.",
      });
    }

    try {
      const existingUser = await models.User.findOne({ where: { email } });

      if (existingUser) {
        return res.status(409).render("admin/students", {
          user: req.session.user,
          students: [],
          error: "A user with this email already exists.",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      await models.User.create({
        name,
        email,
        password: hashedPassword,
        role: "student",
      });

      res.redirect("/admin/students");
    } catch (error) {
      console.error("Error creating student:", error);
      res.status(500).render("admin/students", {
        user: req.session.user,
        students: [],
        error: "Internal server error.",
      });
    }
  },
  handleDeleteStudentRequest: async (req, res) => {
    const studentId = req.params.id;

    try {
      const student = await models.User.findByPk(studentId);

      if (!student || student.role !== "student") {
        return res.status(404).render("admin/students", {
          user: req.session.user,
          students: [],
          error: "Student not found.",
        });
      }

      await student.destroy();

      res.redirect("/admin/students");
    } catch (error) {
      console.error("Error deleting student:", error);
      res.status(500).render("admin/students", {
        user: req.session.user,
        error: "Internal server error.",
      });
    }
  },
  showAdminOfficersPage: async (req, res) => {
    try {
      const officers = await models.User.findAll({
        where: { role: "clearance_officer" },
      });

      res.render("admin/officers", {
        user: req.session.user,
        officers: officers,
        error: null,
      });
    } catch (error) {
      console.error("Error fetching clearance officers:", error);
      res.status(500).send("Internal Server Error");
    }
  },
  handleCreateOfficerRequest: async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(422).render("admin/officers", {
        user: req.session.user,
        officers: [],
        error: "Name, email, and password are required.",
      });
    }

    try {
      const existingUser = await models.User.findOne({ where: { email } });

      if (existingUser) {
        return res.status(409).render("admin/officers", {
          user: req.session.user,
          officers: [],
          error: "A user with this email already exists.",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      await models.User.create({
        name,
        email,
        password: hashedPassword,
        role: "clearance_officer",
      });

      res.redirect("/admin/clearance-officers");
    } catch (error) {
      console.error("Error creating clearance officer:", error);
      res.status(500).render("admin/officers", {
        user: req.session.user,
        officers: [],
        error: "Internal server error.",
      });
    }
  },
  handleDeleteOfficerRequest: async (req, res) => {
    const officerId = req.params.id;

    try {
      const officer = await models.User.findByPk(officerId);

      if (!officer || officer.role !== "clearance_officer") {
        return res.status(404).render("admin/officers", {
          user: req.session.user,
          officers: [],
          error: "Clearance officer not found.",
        });
      }

      await officer.destroy();

      res.redirect("/admin/clearance-officers");
    } catch (error) {
      console.error("Error deleting clearance officer:", error);
      res.status(500).render("admin/officers", {
        user: req.session.user,
        officers: [],
        error: "Internal server error.",
      });
    }
  },
  showAdminClearanceRequestsPage: async (req, res) => {
    try {
      const clearanceRequests = await models.ClearanceRequest.findAll({
        include: [
          {
            model: models.User,
            as: "student",
            attributes: ["id", "name", "email"],
          },
        ],
      });

      res.render("admin/clearance_requests", {
        user: req.session.user,
        error: null,
        clearanceRequests: clearanceRequests,
      });
    } catch (error) {
      console.error("Error fetching clearance requests:", error);
      res.status(500).send("Internal Server Error");
    }
  },
  handleUpdateClearanceRequestStatus: async (req, res) => {
    const requestId = req.params.id;
    const { status } = req.body;

    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).render("admin/clearance_requests", {
        user: req.session.user,
        clearanceRequests: [],
        error: "Invalid status value.",
      });
    }

    try {
      const clearanceRequest =
        await models.ClearanceRequest.findByPk(requestId);

      if (!clearanceRequest) {
        return res.status(404).render("admin/clearance_requests", {
          user: req.session.user,
          clearanceRequests: [],
          error: "Clearance request not found.",
        });
      }

      clearanceRequest.status = status;
      await clearanceRequest.save();

      res.redirect("/admin/clearance-requests");
    } catch (error) {
      console.error("Error updating clearance request status:", error);
      res.status(500).render("admin/clearance_requests", {
        user: req.session.user,
        error: "Internal server error.",
      });
    }
  },
};
