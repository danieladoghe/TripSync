"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Task_1 = __importDefault(require("../models/Task"));
const Trip_1 = __importDefault(require("../models/Trip"));
const User_1 = __importDefault(require("../models/User"));
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.get("/by-trip/:tripId", auth_1.requireAuth, async (req, res) => {
    const trip = await Trip_1.default.findById(req.params.tripId);
    if (!trip)
        return res.status(404).json({ message: "Trip not found" });
    if (!trip.members.some((m) => m.equals(req.userId)))
        return res.status(403).json({ message: "Not a member" });
    const tasks = await Task_1.default.find({ trip: trip._id }).sort({ createdAt: -1 });
    res.json(tasks);
});
router.post("/", auth_1.requireAuth, async (req, res) => {
    const { tripId, title, assigneeHandle, dueAt } = req.body;
    const trip = await Trip_1.default.findById(tripId);
    if (!trip)
        return res.status(404).json({ message: "Trip not found" });
    if (!trip.members.some((m) => m.equals(req.userId)))
        return res.status(403).json({ message: "Not a member" });
    let assignee;
    if (assigneeHandle) {
        assignee = await User_1.default.findOne({ handle: assigneeHandle.toLowerCase() });
        if (!assignee)
            return res.status(404).json({ message: "Assignee not found" });
    }
    const task = await Task_1.default.create({
        trip: tripId,
        title,
        assignee: assignee?._id,
        assigneeHandleSnapshot: assignee?.handle,
        dueAt
    });
    res.json(task);
});
router.patch("/:id", auth_1.requireAuth, async (req, res) => {
    const task = await Task_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(task);
});
exports.default = router;
