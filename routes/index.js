const express = require("express");
const router = express.Router();

// Home
router.get("/", (req, res) => {
  res.render("index", { 
    title: "Home", 
    user: req.session.user || null 
  });
});

// Login
router.get("/login", (req, res) => {
  res.render("login", { 
    title: "Login", 
    user: req.session.user || null 
  });
});

// Register
router.get("/register", (req, res) => {
  res.render("register", { 
    title: "Register", 
    user: req.session.user || null 
  });
});

module.exports = router;
