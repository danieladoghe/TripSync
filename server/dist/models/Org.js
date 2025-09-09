"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const orgSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    domains: [{ type: String }], // verified domains
    groupAliases: [
        {
            handle: String,
            name: String,
            members: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "User" }]
        }
    ]
}, { timestamps: true });
exports.default = (0, mongoose_1.model)("Org", orgSchema);
