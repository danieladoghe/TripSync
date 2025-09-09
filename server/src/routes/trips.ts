import { Router } from "express";
import Trip from "../models/Trip";
import User from "../models/User";
import { requireAuth, AuthedRequest } from "../middleware/auth";

const router = Router();

router.post("/", requireAuth, async (req: AuthedRequest, res) => {
  const { title, startDate, endDate } = req.body;
  if (!title || typeof title !== "string") return res.status(400).json({ message: "Title is required" });
  
  const tripData: any = { title: title.trim(), owner: req.userId, members: [req.userId] };
  if (startDate && startDate.trim()) tripData.startDate = startDate;
  if (endDate && endDate.trim()) tripData.endDate = endDate;
  
  const trip = await Trip.create(tripData);
  res.json(trip);
});

router.get("/", requireAuth, async (req: AuthedRequest, res) => {
  const trips = await Trip.find({ members: req.userId }).sort({ createdAt: -1 });
  res.json(trips);
});

router.get("/:id", requireAuth, async (req: AuthedRequest, res) => {
  const trip = await Trip.findById(req.params.id);
  if (!trip) return res.status(404).json({ message: "Not found" });
  if (!trip.members.some((m) => m.equals(req.userId))) return res.status(403).json({ message: "Forbidden" });
  res.json(trip);
});

router.patch("/:id", requireAuth, async (req: AuthedRequest, res) => {
  const { title, startDate, endDate, visibility } = req.body || {};
  const updates: any = {};
  if (typeof title === "string" && title.trim().length) updates.title = title;
  if (startDate !== undefined) updates.startDate = startDate;
  if (endDate !== undefined) updates.endDate = endDate;
  if (["public", "followers", "members", "org"].includes(visibility)) updates.visibility = visibility;
  const trip = await Trip.findOneAndUpdate(
    { _id: req.params.id, owner: req.userId },
    { $set: updates },
    { new: true }
  );
  if (!trip) return res.status(404).json({ message: "Not found" });
  res.json(trip);
});

router.post("/:id/invite", requireAuth, async (req: AuthedRequest, res) => {
  const { handle } = req.body;
  const user = await User.findOne({ handle: handle.toLowerCase() });
  if (!user) return res.status(404).json({ message: "User not found" });
  
  const trip = await Trip.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { members: user._id } },
    { new: true }
  );
  res.json(trip);
});

// Search users to invite to trip
router.get("/:id/invite/search", requireAuth, async (req: AuthedRequest, res) => {
  const { q, limit = 10 } = req.query;
  if (!q || typeof q !== "string") return res.status(400).json({ message: "Query required" });
  
  const trip = await Trip.findById(req.params.id);
  if (!trip) return res.status(404).json({ message: "Trip not found" });
  if (!trip.members.some((m) => m.equals(req.userId))) return res.status(403).json({ message: "Forbidden" });
  
  const users = await User.find({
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
  .limit(parseInt(limit as string))
  .sort({ followerCount: -1 });
  
  res.json(users);
});

export default router;