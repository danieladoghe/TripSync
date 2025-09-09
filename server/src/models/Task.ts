import { Schema, model } from "mongoose";

const taskSchema = new Schema(
  {
    trip: { type: Schema.Types.ObjectId, ref: "Trip", required: true },
    title: { type: String, required: true },
    assignee: { type: Schema.Types.ObjectId, ref: "User" },
    assigneeHandleSnapshot: String,
    dueAt: Date,
    status: { type: String, enum: ["open", "done"], default: "open" },
    checklist: [{ label: String, done: Boolean }]
  },
  { timestamps: true }
);

export default model("Task", taskSchema);