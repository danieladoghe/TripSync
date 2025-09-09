import { Schema, model } from "mongoose";

const orgSchema = new Schema(
  {
    name: { type: String, required: true },
    domains: [{ type: String }], // verified domains
    groupAliases: [
      {
        handle: String,
        name: String,
        members: [{ type: Schema.Types.ObjectId, ref: "User" }]
      }
    ]
  },
  { timestamps: true }
);

export default model("Org", orgSchema);