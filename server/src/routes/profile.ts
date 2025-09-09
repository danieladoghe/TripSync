import { Router } from "express";
import User from "../models/User";
import Follow from "../models/Follow";
import { requireAuth, AuthedRequest } from "../middleware/auth";

const router = Router();

// Current user profile - must come before /:handle route
router.get("/me", requireAuth, async (req: AuthedRequest, res) => {
  const me = await User.findById(req.userId).select("-passwordHash");
  res.json(me);
});

router.patch("/me", requireAuth, async (req: AuthedRequest, res) => {
  const allowed: any = {};
  const { displayName, avatarUrl, bio, location, website, isPrivate, isPublic } = req.body || {};
  if (typeof displayName === "string") allowed.displayName = displayName;
  if (typeof avatarUrl === "string") allowed.avatarUrl = avatarUrl;
  if (typeof bio === "string") allowed.bio = bio;
  if (typeof location === "string") allowed.location = location;
  if (typeof website === "string") allowed.website = website;
  if (typeof isPrivate === "boolean") allowed.isPrivate = isPrivate;
  if (typeof isPublic === "boolean") allowed.isPublic = isPublic;
  const me = await User.findByIdAndUpdate(req.userId, { $set: allowed }, { new: true }).select("-passwordHash");
  res.json(me);
});

// Search users
router.get("/search", async (req, res) => {
  const { q, limit = 10 } = req.query;
  if (!q || typeof q !== "string") return res.status(400).json({ message: "Query required" });
  
  const users = await User.find({
    $and: [
      { isPublic: true },
      {
        $or: [
          { handle: { $regex: q, $options: "i" } },
          { displayName: { $regex: q, $options: "i" } }
        ]
      }
    ]
  })
  .select("-passwordHash -email")
  .limit(parseInt(limit as string))
  .sort({ followerCount: -1 });
  
  res.json(users);
});

// Get user's followers
router.get("/:handle/followers", async (req, res) => {
  const user = await User.findOne({ handle: req.params.handle.toLowerCase() });
  if (!user) return res.status(404).json({ message: "User not found" });
  
  const followers = await Follow.find({ target: user._id, status: "accepted" })
    .populate("follower", "handle displayName avatarUrl")
    .sort({ createdAt: -1 })
    .limit(20);
  
  res.json(followers.map(f => f.follower));
});

// Get user's following
router.get("/:handle/following", async (req, res) => {
  const user = await User.findOne({ handle: req.params.handle.toLowerCase() });
  if (!user) return res.status(404).json({ message: "User not found" });
  
  const following = await Follow.find({ follower: user._id, status: "accepted" })
    .populate("target", "handle displayName avatarUrl")
    .sort({ createdAt: -1 })
    .limit(20);
  
  res.json(following.map(f => f.target));
});

router.get("/:handle", async (req, res) => {
  const handle = req.params.handle.replace(/^@/, "").toLowerCase();
  const profile = await User.findOne({ handle }).select("-passwordHash -email");
  if (!profile) return res.status(404).json({ message: "Not found" });
  res.json(profile);
});

router.post("/:handle/follow", requireAuth, async (req: AuthedRequest, res) => {
  const target = await User.findOne({ handle: req.params.handle.toLowerCase() });
  if (!target) return res.status(404).json({ message: "User not found" });
  if (target._id.equals(req.userId)) return res.status(400).json({ message: "Cannot follow yourself" });

  const status = target.isPrivate ? "pending" : "accepted";
  const rel = await Follow.findOneAndUpdate(
    { follower: req.userId, target: target._id },
    { $setOnInsert: { status } },
    { upsert: true, new: true }
  );
  res.json(rel);
});

export default router;