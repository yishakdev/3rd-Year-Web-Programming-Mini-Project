const express = require("express");
const { homePageController } = require("../controllers/homeController.js");
const {
  showLoginPage,
  handleLoginRequest,
  handleLogoutRequest,
} = require("../controllers/authController.js");
const checkAuth = require("../middlewares/checkAuth.js");
const checkAdmin = require("../middlewares/checkAdmin.js");
const {
  showAdminDashboard,
  showAdminStudentsPage,
  handleCreateStudentRequest,
  handleDeleteStudentRequest,
  showAdminOfficersPage,
  handleCreateOfficerRequest,
  handleDeleteOfficerRequest,
  showAdminClearanceRequestsPage,
  handleUpdateClearanceRequestStatus,
} = require("../controllers/adminController.js");
const checkOfficer = require("../middlewares/checkOfficer.js");
const {
  showOfficerDashboard,
  showOfficerClearanceRequestsPage,
  handleUpdateClearanceRequestStatusFromOfficer,
} = require("../controllers/officerController.js");
const checkStudent = require("../middlewares/checkStudent.js");
const {
  showStudentDashboard,
  showClearanceRequestsPage,
  createClearanceRequest,
} = require("../controllers/studentController.js");

const router = express.Router();

router.get("/", homePageController);
router.get("/login", showLoginPage);
router.post("/login", handleLoginRequest);
router.post("/logout", checkAuth, handleLogoutRequest);

// Admin Routes
router.get("/admin/dashboard", checkAuth, checkAdmin, showAdminDashboard);
router.get("/admin/students", checkAuth, checkAdmin, showAdminStudentsPage);
router.post(
  "/admin/students/create",
  checkAuth,
  checkAdmin,
  handleCreateStudentRequest,
);
router.post(
  "/admin/students/delete/:id",
  checkAuth,
  checkAdmin,
  handleDeleteStudentRequest,
);
router.get(
  "/admin/clearance-officers",
  checkAuth,
  checkAdmin,
  showAdminOfficersPage,
);
router.post(
  "/admin/clearance-officers/create",
  checkAuth,
  checkAdmin,
  handleCreateOfficerRequest,
);
router.post(
  "/admin/clearance-officers/delete/:id",
  checkAuth,
  checkAdmin,
  handleDeleteOfficerRequest,
);
router.get(
  "/admin/clearance-requests",
  checkAuth,
  checkAdmin,
  showAdminClearanceRequestsPage,
);
router.get(
  "/admin/clearance-requests/update/:id",
  checkAuth,
  checkAdmin,
  handleUpdateClearanceRequestStatus,
);

// Officer Routes
router.get("/officer/dashboard", checkAuth, checkOfficer, showOfficerDashboard);
router.get(
  "/officer/clearance-requests",
  checkAuth,
  checkOfficer,
  showOfficerClearanceRequestsPage,
);
router.post(
  "/officer/clearance-requests/update/:id",
  checkAuth,
  checkOfficer,
  handleUpdateClearanceRequestStatusFromOfficer,
);

// Student Routes
router.get("/student/dashboard", checkAuth, checkStudent, showStudentDashboard);
router.get(
  "/student/clearance-requests",
  checkAuth,
  checkStudent,
  showClearanceRequestsPage,
);
router.post(
  "/student/clearance-requests/create",
  checkAuth,
  checkStudent,
  createClearanceRequest,
);

module.exports = router;
