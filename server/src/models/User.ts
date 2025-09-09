import { Schema, model, Types } from "mongoose";

export interface IUser {
  _id: Types.ObjectId;
  email: string;
  passwordHash: string;
  handle: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  location?: string;
  website?: string;
  orgId?: Types.ObjectId;
  isPrivate: boolean;
  isPublic: boolean;
  followerCount: number;
  followingCount: number;
}

const userSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    handle: { type: String, required: true, unique: true, index: true },
    displayName: { type: String, required: true },
    avatarUrl: String,
    bio: String,
    location: String,
    website: String,
    orgId: { type: Schema.Types.ObjectId, ref: "Org" },
    isPrivate: { type: Boolean, default: false },
    isPublic: { type: Boolean, default: true },
    followerCount: { type: Number, default: 0 },
    followingCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default model<IUser>("User", userSchema);