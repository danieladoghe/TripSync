import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User";
import { env } from "../config/env";

const router = Router();

router.post("/register", async (req, res) => {
  const { email, password, handle, displayName } = req.body;
  const exists = await User.findOne({ $or: [{ email }, { handle: handle?.toLowerCase() }] });
  if (exists) return res.status(400).json({ message: "Email or handle already in use" });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({
    email,
    passwordHash,
    handle: handle.toLowerCase(),
    displayName
  });

  const token = jwt.sign({ sub: user._id.toString() }, env.jwt, { expiresIn: "7d" });
  res.json({ token, user: { id: user._id, handle: user.handle, displayName: user.displayName } });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(400).json({ message: "Invalid credentials" });
  const token = jwt.sign({ sub: user._id.toString() }, env.jwt, { expiresIn: "7d" });
  res.json({ token, user: { id: user._id, handle: user.handle, displayName: user.displayName } });
});

export default router;