"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Media_1 = __importDefault(require("../models/Media"));
const Trip_1 = __importDefault(require("../models/Trip"));
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.get("/:tripId", auth_1.requireAuth, async (req, res) => {
    const trip = await Trip_1.default.findById(req.params.tripId);
    if (!trip)
        return res.status(404).json({ message: "Trip not found" });
    if (!trip.members.some((m) => m.equals(req.userId)))
        return res.status(403).json({ message: "Not a member" });
    const media = await Media_1.default.find({ trip: req.params.tripId }).sort({ createdAt: -1 });
    res.json(media);
});
router.post("/", auth_1.requireAuth, async (req, res) => {
    const { tripId, url, caption, visibility } = req.body; // URL stub
    const trip = await Trip_1.default.findById(tripId);
    if (!trip)
        return res.status(404).json({ message: "Trip not found" });
    if (!trip.members.some((m) => m.equals(req.userId)))
        return res.status(403).json({ message: "Not a member" });
    const media = await Media_1.default.create({ trip: tripId, uploader: req.userId, url, caption, visibility });
    res.json(media);
});
// Upload profile media (avatar, etc.)
router.post("/profile", auth_1.requireAuth, async (req, res) => {
    const { url, type = "avatar" } = req.body;
    if (!url || typeof url !== "string")
        return res.status(400).json({ message: "URL required" });
    const media = {
        url,
        type,
        uploadedBy: req.userId,
        uploadedAt: new Date()
    };
    res.json(media);
});
exports.default = router;
