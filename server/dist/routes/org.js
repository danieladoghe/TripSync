"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.post("/", auth_1.requireAuth, async (req, res) => {
    // create org
    // const org = await Org.create(req.body);
    // res.json(org);
    res.json({ ok: true }); // temp stub if you haven’t pasted model code yet
});
router.post("/:id/aliases", auth_1.requireAuth, async (req, res) => {
    // const { handle, name, memberIds } = req.body;
    // const org = await Org.findByIdAndUpdate(
    //   req.params.id,
    //   { $push: { groupAliases: { handle, name, members: memberIds } } },
    //   { new: true }
    // );
    // res.json(org);
    res.json({ ok: true }); // temp stub
});
exports.default = router;
