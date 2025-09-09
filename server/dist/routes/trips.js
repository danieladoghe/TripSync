"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Trip_1 = __importDefault(require("../models/Trip"));
const User_1 = __importDefault(require("../models/User"));
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.post("/", auth_1.requireAuth, async (req, res) => {
    const { title, startDate, endDate } = req.body;
    if (!title || typeof title !== "string")
        return res.status(400).json({ message: "Title is required" });
    const tripData = { title: title.trim(), owner: req.userId, members: [req.userId] };
    if (startDate && startDate.trim())
        tripData.startDate = startDate;
    if (endDate && endDate.trim())
        tripData.endDate = endDate;
    const trip = await Trip_1.default.create(tripData);
    res.json(trip);
});
router.get("/", auth_1.requireAuth, async (req, res) => {
    const trips = await Trip_1.default.find({ members: req.userId }).sort({ createdAt: -1 });
    res.json(trips);
});
router.get("/:id", auth_1.requireAuth, async (req, res) => {
    const trip = await Trip_1.default.findById(req.params.id);
    if (!trip)
        return res.status(404).json({ message: "Not found" });
    if (!trip.members.some((m) => m.equals(req.userId)))
        return res.status(403).json({ message: "Forbidden" });
    res.json(trip);
});
router.patch("/:id", auth_1.requireAuth, async (req, res) => {
    const { title, startDate, endDate, visibility } = req.body || {};
    const updates = {};
    if (typeof title === "string" && title.trim().length)
        updates.title = title;
    if (startDate !== undefined)
        updates.startDate = startDate;
    if (endDate !== undefined)
        updates.endDate = endDate;
    if (["public", "followers", "members", "org"].includes(visibility))
        updates.visibility = visibility;
    const trip = await Trip_1.default.findOneAndUpdate({ _id: req.params.id, owner: req.userId }, { $set: updates }, { new: true });
    if (!trip)
        return res.status(404).json({ message: "Not found" });
    res.json(trip);
});
router.post("/:id/invite", auth_1.requireAuth, async (req, res) => {
    const { handle } = req.body;
    const user = await User_1.default.findOne({ handle: handle.toLowerCase() });
    if (!user)
        return res.status(404).json({ message: "User not found" });
    const trip = await Trip_1.default.findByIdAndUpdate(req.params.id, { $addToSet: { members: user._id } }, { new: true });
    res.json(trip);
});
// Search users to invite to trip
router.get("/:id/invite/search", auth_1.requireAuth, async (req, res) => {
    const { q, limit = 10 } = req.query;
    if (!q || typeof q !== "string")
        return res.status(400).json({ message: "Query required" });
    const trip = await Trip_1.default.findById(req.params.id);
    if (!trip)
        return res.status(404).json({ message: "Trip not found" });
    if (!trip.members.some((m) => m.equals(req.userId)))
        return res.status(403).json({ message: "Forbidden" });
    const users = await User_1.default.find({
        $and: [
            { _id: { $nin: trip.members } }, // Not already a member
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
exports.default = router;
