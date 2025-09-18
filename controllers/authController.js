const User = require("../models/User");

exports.getRegister = (req, res) => {
  res.render("register");
};

exports.postRegister = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;
    const user = new User({ username, email, phone, password });
    await user.save();
    res.redirect("/auth/login");
  } catch (err) {
    res.send("Error: " + err.message);
  }
};

exports.getLogin = (req, res) => {
  res.render("login");
};

exports.postLogin = async (req, res) => {
  const { email, password } = req.body;   // đổi username -> email
  const user = await User.findOne({ email }); // tìm theo email
  if (user && await user.comparePassword(password)) {
    req.session.user = user;
    return res.redirect("/");
  }
  res.send("Sai email hoặc mật khẩu");
};

exports.getLogout = (req, res) => {
  req.session.destroy();
  res.redirect("/auth/login");
};

exports.getForgot = (req, res) => {
  res.render("forgot");
};
exports.postForgot = async (req, res) => {
  try {
    const { email } = req.body;

    // Tìm user theo email
    const user = await User.findOne({ email });
    if (!user) {
      return res.send("Email này không tồn tại trong hệ thống.");
    }

    // TODO: tạo token reset password + gửi mail cho user
    // Hiện tại mình chỉ log ra để test
    console.log(`Password reset requested for ${email}`);

    // Chuyển hướng hoặc hiển thị thông báo
    res.send("Hệ thống đã gửi link reset password (demo).");
  } catch (err) {
    res.send("Error: " + err.message);
  }
};