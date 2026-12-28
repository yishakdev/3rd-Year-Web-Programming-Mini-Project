const models = require("../models");

module.exports = {
  showOfficerDashboard: async (req, res) => {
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

    res.render("officer/dashboard", {
      user: req.session.user,
      totalClearanceRequests: totalClearanceRequests,
      totalPendingClearanceRequests: totalPendingClearanceRequests,
      totalApprovedClearanceRequests: totalApprovedClearanceRequests,
      totalRejectedClearanceRequests: totalRejectedClearanceRequests,
    });
  },
  showOfficerClearanceRequestsPage: async (req, res) => {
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

      res.render("officer/requests", {
        user: req.session.user,
        error: null,
        clearanceRequests: clearanceRequests,
      });
    } catch (error) {
      console.error("Error fetching clearance requests:", error);
      res.status(500).send("Internal Server Error");
    }
  },
  handleUpdateClearanceRequestStatusFromOfficer: async (req, res) => {
    const requestId = req.params.id;
    const { status } = req.body;

    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).render("officer/requests", {
        user: req.session.user,
        clearanceRequests: [],
        error: "Invalid status value.",
      });
    }

    try {
      const clearanceRequest =
        await models.ClearanceRequest.findByPk(requestId);

      if (!clearanceRequest) {
        return res.status(404).render("officer/requests", {
          user: req.session.user,
          clearanceRequests: [],
          error: "Clearance request not found.",
        });
      }

      clearanceRequest.status = status;
      await clearanceRequest.save();

      res.redirect("/officer/clearance-requests");
    } catch (error) {
      console.error("Error updating clearance request status:", error);
      res.status(500).render("officer/requests", {
        user: req.session.user,
        error: "Internal server error.",
      });
    }
  },
};
