import mongoose, { Document, Schema, Model } from "mongoose";

/*
  IChatRoom Interface
*/
export interface IChatRoom extends Document {
  userId: mongoose.Types.ObjectId;
  riderId: mongoose.Types.ObjectId;
  orderId: mongoose.Types.ObjectId;
  riderUserId: string;
  status: "active" | "closed";
  createdAt: Date;
  updatedAt: Date;
}

/*
  ChatRoom Schema
*/
const chatRoomSchema: Schema<IChatRoom> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    riderId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    orderId: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      unique: true,   // one chat per order
      index: true
    },

    status: {
      type: String,
      enum: ["active", "closed"],
      default: "active"
    },
    riderUserId: {
      type: String,
      required: true,
      index: true
    },



  },
  {
    timestamps: true
  }
);

/*
  Compound Index (optional optimization)
  Helps when finding chat between specific user & delivery boy
*/
chatRoomSchema.index({ userId: 1, riderUserId: 1 });

/*
  Prevent model overwrite error in development
*/
const ChatRoom: Model<IChatRoom> =
  mongoose.models.ChatRoom ||
  mongoose.model<IChatRoom>("ChatRoom", chatRoomSchema);

export default ChatRoom;