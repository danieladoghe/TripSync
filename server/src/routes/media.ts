import { Router } from "express";
import Media from "../models/Media";
import Trip from "../models/Trip";
import { requireAuth, AuthedRequest } from "../middleware/auth";

const router = Router();

router.get("/:tripId", requireAuth, async (req: AuthedRequest, res) => {
  const trip = await Trip.findById(req.params.tripId);
  if (!trip) return res.status(404).json({ message: "Trip not found" });
  if (!trip.members.some((m) => m.equals(req.userId))) return res.status(403).json({ message: "Not a member" });
  const media = await Media.find({ trip: req.params.tripId }).sort({ createdAt: -1 });
  res.json(media);
});

router.post("/", requireAuth, async (req: AuthedRequest, res) => {
  const { tripId, url, caption, visibility } = req.body; // URL stub
  const trip = await Trip.findById(tripId);
  if (!trip) return res.status(404).json({ message: "Trip not found" });
  if (!trip.members.some((m) => m.equals(req.userId))) return res.status(403).json({ message: "Not a member" });
  const media = await Media.create({ trip: tripId, uploader: req.userId, url, caption, visibility });
  res.json(media);
});

// Upload profile media (avatar, etc.)
router.post("/profile", requireAuth, async (req: AuthedRequest, res) => {
  const { url, type = "avatar" } = req.body;
  if (!url || typeof url !== "string") return res.status(400).json({ message: "URL required" });
  
  const media = {
    url,
    type,
    uploadedBy: req.userId,
    uploadedAt: new Date()
  };
  
  res.json(media);
});

export default router;