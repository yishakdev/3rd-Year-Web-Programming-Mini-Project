const bcrypt = require("bcrypt");
const models = require("../models");

module.exports = {
  showLoginPage: (req, res) => {
    if (req.session.user) {
      const userRole = req.session.user.role;

      if (userRole === "admin") {
        return res.redirect("/admin/dashboard");
      } else if (userRole === "student") {
        return res.redirect("/student/dashboard");
      } else if (userRole === "clearance_officer") {
        return res.redirect("/officer/dashboard");
      }
    }

    return res.render("login", { error: null });
  },
  handleLoginRequest: async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(422)
        .render("login", { error: "Email and password are required." });
    }

    try {
      const user = await models.User.findOne({ where: { email } });

      if (!user) {
        return res
          .status(401)
          .render("login", { error: "Invalid email or password." });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (!isPasswordValid) {
        return res
          .status(401)
          .render("login", { error: "Invalid email or password." });
      }

      req.session.user = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      };

      if (user.role === "admin") {
        return res.redirect("/admin/dashboard");
      } else if (user.role === "student") {
        return res.redirect("/student/dashboard");
      } else if (user.role === "clearance-officer") {
        return res.redirect("/officer/dashboard");
      }

      return res.redirect("/dashboard");
    } catch (error) {
      console.error("Error during login:", error);
      return res.status(500).json({ message: "Internal server error." });
    }
  },
  handleLogoutRequest: (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        console.error("Error destroying session:", err);
        return res.status(500).json({ message: "Internal server error." });
      }
      res.redirect("/login");
    });
  },
};
