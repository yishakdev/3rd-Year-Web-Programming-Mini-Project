import express from "express";
import dotenv from "dotenv";
import path from "path";
import router from "./routes/routes.js";

// Intialization
const app = express();
dotenv.config();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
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
