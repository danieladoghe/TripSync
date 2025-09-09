"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const taskSchema = new mongoose_1.Schema({
    trip: { type: mongoose_1.Schema.Types.ObjectId, ref: "Trip", required: true },
    title: { type: String, required: true },
    assignee: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    assigneeHandleSnapshot: String,
    dueAt: Date,
    status: { type: String, enum: ["open", "done"], default: "open" },
    checklist: [{ label: String, done: Boolean }]
}, { timestamps: true });
exports.default = (0, mongoose_1.model)("Task", taskSchema);
