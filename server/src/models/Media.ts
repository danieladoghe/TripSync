import { Schema, model } from "mongoose";

const mediaSchema = new Schema(
  {
    trip: { type: Schema.Types.ObjectId, ref: "Trip", required: true },
    uploader: { type: Schema.Types.ObjectId, ref: "User", required: true },
    url: { type: String, required: true }, // URL stub for now
    caption: String,
    visibility: {
      type: String,
      enum: ["public", "followers", "members", "org"],
      default: "members"
    }
  },
  { timestamps: true }
);

export default model("Media", mediaSchema);