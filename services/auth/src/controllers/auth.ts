import User from "../model/User.js";
import jwt from "jsonwebtoken";
import TryCatch from "../middlewares/trycatch.js";
import { AuthenticatedRequest } from "../middlewares/isAuth.js";
import { oauth2client } from "../config/googleConfig.js";
import axios from "axios";


export const loginUser = TryCatch(async (req, res) => {
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({
      message: "Authorization code is required",
    });
  }

  // 🔥 Exchange authorization code for tokens
  const { tokens } = await oauth2client.getToken({
    code,
  });

  oauth2client.setCredentials(tokens);

  if (!tokens.access_token) {
    return res.status(400).json({
      message: "Failed to get access token",
    });
  }

  // 🔥 Get user info from Google
  const userRes = await axios.get(
    "https://www.googleapis.com/oauth2/v1/userinfo?alt=json",
    {
      headers: {
        Authorization: `Bearer ${tokens.access_token}`,
      },
    }
  );

  const { email, name, picture } = userRes.data;

  if (!email) {
    return res.status(400).json({
      message: "Google authentication failed",
    });
  }

  // 🔥 Check if user exists
  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({
      name,
      email,
      image: picture,
    });
  }

  // 🔥 Create JWT
  const token = jwt.sign(
    { userId: user._id,user:user },
    
    process.env.JWT_SEC as string,
    { expiresIn: "15d" }
  );

  res.status(200).json({
    message: "Logged in successfully",
    token,
    user,
  });
});

// Allowed roles now include Admin
const allowedRoles = ["customer", "rider", "seller", "admin"] as const;
type Role = (typeof allowedRoles)[number];

export const addUserRole = TryCatch(async (req: AuthenticatedRequest, res) => {
  console.log("addUserRole called");

  // 1️⃣ Check if user is authenticated
  if (!req.user?._id) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  console.log("Authenticated user:", req.user);
  const { role } = req.body as { role: Role };

  // 2️⃣ Validate role
  if (!allowedRoles.includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }

  // 3️⃣ Admin logic: prevent multiple Admins
  if (role === "admin") {
    const existingAdmin = await User.findOne({ role: "admin" });
    if (existingAdmin) {
      return res.status(400).json({ message: "Admin already exists" });
    }
  }

  // 4️⃣ Update user's role
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { role },
    { new: true }
  );

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // 5️⃣ Generate JWT
  const token = jwt.sign({ user }, process.env.JWT_SEC as string, {
    expiresIn: "15d",
  });

  // 6️⃣ Send updated user and token
  res.json({ user, token });
});

export const myProfile = TryCatch(async (req: AuthenticatedRequest, res) => {
  const user = req.user;
  res.json(user);
});


// 🔍 GET /api/auth/admin-exists
export const adminExists = TryCatch(async (req: AuthenticatedRequest, res) => {
  try {
    const admin = await User.findOne({ role: "Admin" });
    res.status(200).json({ exists: !!admin });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});






