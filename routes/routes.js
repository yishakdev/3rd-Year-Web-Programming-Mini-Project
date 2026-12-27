const express = require("express");
const { homePageController } = require("../controllers/homeController.js");
const {
  showLoginPage,
  handleLoginRequest,
} = require("../controllers/authController.js");

const router = express.Router();

router.get("/", homePageController);
router.get("/login", showLoginPage);
router.post("/login", handleLoginRequest);

module.exports = router;
