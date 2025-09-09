"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const User_1 = __importDefault(require("../models/User"));
const Follow_1 = __importDefault(require("../models/Follow"));
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Current user profile - must come before /:handle route
router.get("/me", auth_1.requireAuth, async (req, res) => {
    const me = await User_1.default.findById(req.userId).select("-passwordHash");
    res.json(me);
});
router.patch("/me", auth_1.requireAuth, async (req, res) => {
    const allowed = {};
    const { displayName, avatarUrl, bio, location, website, isPrivate, isPublic } = req.body || {};
    if (typeof displayName === "string")
        allowed.displayName = displayName;
    if (typeof avatarUrl === "string")
        allowed.avatarUrl = avatarUrl;
    if (typeof bio === "string")
        allowed.bio = bio;
    if (typeof location === "string")
        allowed.location = location;
    if (typeof website === "string")
        allowed.website = website;
    if (typeof isPrivate === "boolean")
        allowed.isPrivate = isPrivate;
    if (typeof isPublic === "boolean")
        allowed.isPublic = isPublic;
    const me = await User_1.default.findByIdAndUpdate(req.userId, { $set: allowed }, { new: true }).select("-passwordHash");
    res.json(me);
});
// Search users
router.get("/search", async (req, res) => {
    const { q, limit = 10 } = req.query;
    if (!q || typeof q !== "string")
        return res.status(400).json({ message: "Query required" });
    const users = await User_1.default.find({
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
        .limit(parseInt(limit))
        .sort({ followerCount: -1 });
    res.json(users);
});
// Get user's followers
router.get("/:handle/followers", async (req, res) => {
    const user = await User_1.default.findOne({ handle: req.params.handle.toLowerCase() });
    if (!user)
        return res.status(404).json({ message: "User not found" });
    const followers = await Follow_1.default.find({ target: user._id, status: "accepted" })
        .populate("follower", "handle displayName avatarUrl")
        .sort({ createdAt: -1 })
        .limit(20);
    res.json(followers.map(f => f.follower));
});
// Get user's following
router.get("/:handle/following", async (req, res) => {
    const user = await User_1.default.findOne({ handle: req.params.handle.toLowerCase() });
    if (!user)
        return res.status(404).json({ message: "User not found" });
    const following = await Follow_1.default.find({ follower: user._id, status: "accepted" })
        .populate("target", "handle displayName avatarUrl")
        .sort({ createdAt: -1 })
        .limit(20);
    res.json(following.map(f => f.target));
});
router.get("/:handle", async (req, res) => {
    const handle = req.params.handle.replace(/^@/, "").toLowerCase();
    const profile = await User_1.default.findOne({ handle }).select("-passwordHash -email");
    if (!profile)
        return res.status(404).json({ message: "Not found" });
    res.json(profile);
});
router.post("/:handle/follow", auth_1.requireAuth, async (req, res) => {
    const target = await User_1.default.findOne({ handle: req.params.handle.toLowerCase() });
    if (!target)
        return res.status(404).json({ message: "User not found" });
    if (target._id.equals(req.userId))
        return res.status(400).json({ message: "Cannot follow yourself" });
    const status = target.isPrivate ? "pending" : "accepted";
    const rel = await Follow_1.default.findOneAndUpdate({ follower: req.userId, target: target._id }, { $setOnInsert: { status } }, { upsert: true, new: true });
    res.json(rel);
});
exports.default = router;
