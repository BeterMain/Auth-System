const RegisterModel = require("../models/register-model");

// controller function for POST /register
exports.createUser = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password required" });
  }

  try {
    const existingUser = await RegisterModel.findUser(username);
    if (existingUser) {
      return res.status(400).json({ error: "User already exists!" });
    }

    const newUser = await RegisterModel.createUser(username, password);
    res.status(201).json(newUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
