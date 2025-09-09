"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const userSchema = new mongoose_1.Schema({
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    handle: { type: String, required: true, unique: true, index: true },
    displayName: { type: String, required: true },
    avatarUrl: String,
    bio: String,
    location: String,
    website: String,
    orgId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Org" },
    isPrivate: { type: Boolean, default: false },
    isPublic: { type: Boolean, default: true },
    followerCount: { type: Number, default: 0 },
    followingCount: { type: Number, default: 0 }
}, { timestamps: true });
exports.default = (0, mongoose_1.model)("User", userSchema);
