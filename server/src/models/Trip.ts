import { Schema, model } from "mongoose";

const itineraryItem = new Schema({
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

const tripSchema = new Schema(
  {
    title: { type: String, required: true },
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    members: [{ type: Schema.Types.ObjectId, ref: "User" }],
    orgId: { type: Schema.Types.ObjectId, ref: "Org" },
    visibility: {
      type: String,
      enum: ["public", "followers", "members", "org"],
      default: "members"
    },
    startDate: Date,
    endDate: Date,
    itinerary: [itineraryItem]
  },
  { timestamps: true }
);

export default model("Trip", tripSchema);