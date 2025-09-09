import { Router } from "express";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.post("/", requireAuth, async (req, res) => {
  // create org
  // const org = await Org.create(req.body);
  // res.json(org);
  res.json({ ok: true }); // temp stub if you haven’t pasted model code yet
});

router.post("/:id/aliases", requireAuth, async (req, res) => {
  // const { handle, name, memberIds } = req.body;
  // const org = await Org.findByIdAndUpdate(
  //   req.params.id,
  //   { $push: { groupAliases: { handle, name, members: memberIds } } },
  //   { new: true }
  // );
  // res.json(org);
  res.json({ ok: true }); // temp stub
});

export default router;