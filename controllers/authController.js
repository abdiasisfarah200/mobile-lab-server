const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function sendToken(res, status, user) {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.status(status).json({ token: token });
}

async function register(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: "Type your email and password" });
  }
  const existing = await User.findOne({ email: email });
  if (existing) {
    return res.status(400).json({ message: "This email already has an account" });
  }
  const hash = await bcrypt.hash(String(password), 10);
  const user = await User.create({ email: email, password: hash });
  sendToken(res, 201, user);
}

async function login(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: "Type your email and password" });
  }
  const user = await User.findOne({ email: email });
  if (!user) {
    return res.status(401).json({ message: "Wrong email or password" });
  }
  const match = await bcrypt.compare(String(password), user.password);
  if (!match) {
    return res.status(401).json({ message: "Wrong email or password" });
  }
  sendToken(res, 200, user);
}

module.exports = { register, login };
