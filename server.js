const express = require("express");
const path = require("path");
const session = require("express-session");
const router = require("./routes/routes.js");
require("dotenv").config();

// Intialization
const app = express();
const port = process.env.PORT;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    },
  }),
);
app.use("/public", express.static(path.join(path.resolve(), "public")));

// View Engine Setup
app.set("view engine", "ejs");
app.set("views", path.join(path.resolve(), "views"));

// Routes
app.use("/", router);

// Listen to the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
