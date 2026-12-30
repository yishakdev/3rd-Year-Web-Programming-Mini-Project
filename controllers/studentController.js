const models = require("../models");

module.exports = {
  showStudentDashboard: async (req, res) => {
    const totalClearanceRequests = await models.ClearanceRequest.count({
      where: {
        student_id: req.session.user.id,
      },
    });

    const totalApprovedClearanceRequests = await models.ClearanceRequest.count({
      where: {
        student_id: req.session.user.id,
        status: "approved",
      },
    });

    const totalRejectedClearanceRequests = await models.ClearanceRequest.count({
      where: {
        student_id: req.session.user.id,
        status: "rejected",
      },
    });

    const totalPendingClearanceRequests = await models.ClearanceRequest.count({
      where: {
        student_id: req.session.user.id,
        status: "pending",
      },
    });

    return res.render("student/dashboard", {
      totalClearanceRequests,
      totalApprovedClearanceRequests,
      totalRejectedClearanceRequests,
      totalPendingClearanceRequests,
      user: req.session.user,
      error: null,
    });
  },
  showClearanceRequestsPage: async (req, res) => {
    const clearanceRequests = await models.ClearanceRequest.findAll({
      where: {
        student_id: req.session.user.id,
      },
      order: [["createdAt", "DESC"]],
    });

    return res.render("student/requests", {
      clearanceRequests,
      user: req.session.user,
      error: null,
    });
  },
  createClearanceRequest: async (req, res) => {
    try {
      const { reason } = req.body;

      if (!reason) {
        return res.status(422).render("student/requests", {
          error: "Reason is required",
          user: req.session.user,
          clearanceRequests: [],
        });
      }

      await models.ClearanceRequest.create({
        student_id: req.session.user.id,
        reason,
        status: "pending",
        submittedAt: new Date(),
      });

      return res.redirect("/student/clearance-requests");
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  },
};
