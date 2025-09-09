"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const followSchema = new mongoose_1.Schema({
    follower: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    target: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["pending", "accepted", "blocked"], default: "accepted" }
}, { timestamps: true });
followSchema.index({ follower: 1, target: 1 }, { unique: true });
exports.default = (0, mongoose_1.model)("Follow", followSchema);
