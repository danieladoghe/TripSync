import { Schema, model } from "mongoose";

const followSchema = new Schema(
  {
    follower: { type: Schema.Types.ObjectId, ref: "User", required: true },
    target: { type: Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["pending", "accepted", "blocked"], default: "accepted" }
  },
  { timestamps: true }
);

followSchema.index({ follower: 1, target: 1 }, { unique: true });

export default model("Follow", followSchema);