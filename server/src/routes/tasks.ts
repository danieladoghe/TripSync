import { Router } from "express";
import Task from "../models/Task";
import Trip from "../models/Trip";
import User from "../models/User";
import { requireAuth, AuthedRequest } from "../middleware/auth";

const router = Router();

router.get("/by-trip/:tripId", requireAuth, async (req: AuthedRequest, res) => {
  const trip = await Trip.findById(req.params.tripId);
  if (!trip) return res.status(404).json({ message: "Trip not found" });
  if (!trip.members.some((m) => m.equals(req.userId))) return res.status(403).json({ message: "Not a member" });
  const tasks = await Task.find({ trip: trip._id }).sort({ createdAt: -1 });
  res.json(tasks);
});

router.post("/", requireAuth, async (req: AuthedRequest, res) => {
  const { tripId, title, assigneeHandle, dueAt } = req.body;
  const trip = await Trip.findById(tripId);
  if (!trip) return res.status(404).json({ message: "Trip not found" });
  if (!trip.members.some((m) => m.equals(req.userId))) return res.status(403).json({ message: "Not a member" });

  let assignee;
  if (assigneeHandle) {
    assignee = await User.findOne({ handle: assigneeHandle.toLowerCase() });
    if (!assignee) return res.status(404).json({ message: "Assignee not found" });
  }
  const task = await Task.create({
    trip: tripId,
    title,
    assignee: assignee?._id,
    assigneeHandleSnapshot: assignee?.handle,
    dueAt
  });
  res.json(task);
});

router.patch("/:id", requireAuth, async (req: AuthedRequest, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(task);
});

export default router;