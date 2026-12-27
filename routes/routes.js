const express = require("express");
const { homePageController } = require("../controllers/homeController.js");

const router = express.Router();

router.get("/", homePageController);

module.exports = router;
