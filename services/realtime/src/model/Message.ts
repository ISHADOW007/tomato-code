import mongoose, { Document, Schema, Model } from "mongoose";

/*
  IMessage Interface
*/
export interface IMessage extends Document {
  chatRoomId: mongoose.Types.ObjectId;
  senderId: mongoose.Types.ObjectId;
  messageType: "text" | "image";
  text?: string;
  imageUrl?: string;
  seen: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/*
  Message Schema
*/
const messageSchema: Schema<IMessage> = new Schema(
  {
    chatRoomId: {
      type: Schema.Types.ObjectId,
      ref: "ChatRoom",
      required: true,
      index: true
    },

    senderId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    messageType: {
      type: String,
      enum: ["text", "image"],
      default: "text"
    },

    text: {
      type: String,
      trim: true,
      required: function (this: IMessage) {
        return this.messageType === "text";
      }
    },

    imageUrl: {
      type: String,
      required: function (this: IMessage) {
        return this.messageType === "image";
      }
    },

    seen: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

/*
  Compound Index (for fast room message fetching)
*/
messageSchema.index({ roomId: 1, createdAt: -1 });

/*
  Model Export (prevents overwrite in dev with nodemon)
*/
const Message: Model<IMessage> =
  mongoose.models.Message ||
  mongoose.model<IMessage>("Message", messageSchema);

export default Message;