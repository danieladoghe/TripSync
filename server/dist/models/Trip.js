"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const itineraryItem = new mongoose_1.Schema({
    day: Number,
    start: Date,
    end: Date,
    kind: {
        type: String,
        enum: ["flight", "lodging", "transport", "meal", "activity", "note"],
        default: "activity"
    },
    title: String,
    location: String,
    lat: Number,
    lng: Number
});
const tripSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    owner: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    members: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "User" }],
    orgId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Org" },
    visibility: {
        type: String,
        enum: ["public", "followers", "members", "org"],
        default: "members"
    },
    startDate: Date,
    endDate: Date,
    itinerary: [itineraryItem]
}, { timestamps: true });
exports.default = (0, mongoose_1.model)("Trip", tripSchema);
