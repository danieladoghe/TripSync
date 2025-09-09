"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mediaSchema = new mongoose_1.Schema({
    trip: { type: mongoose_1.Schema.Types.ObjectId, ref: "Trip", required: true },
    uploader: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    url: { type: String, required: true }, // URL stub for now
    caption: String,
    visibility: {
        type: String,
        enum: ["public", "followers", "members", "org"],
        default: "members"
    }
}, { timestamps: true });
exports.default = (0, mongoose_1.model)("Media", mediaSchema);
