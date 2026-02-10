// src/controllers/auth.controller.js
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import { generateAccessToken, generateRefreshToken } from "../utils/jwt.js";

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password)))
    return res.status(401).json({ message: "Invalid credentials" });

  res.json({
    user: {
      id: user._id,
      name: user.name,
      role: user.role,
      email: user.email,
    },
    accessToken: generateAccessToken(user),
    refreshToken: generateRefreshToken(user),
  });
};

export const refreshToken = (req, res) => {
  const { refreshToken } = req.body;

  jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET, (err, payload) => {
    if (err) return res.sendStatus(403);

    res.json({
      accessToken: generateAccessToken({ _id: payload.id }),
    });
  });
};
