import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  image: string;
  role: string;
}

const schema: Schema<IUser> = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    image: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: null,
      
    },
  },
  {
    timestamps: true,
  }
);



// 🔒 Only ONE Admin allowed in database
schema.index(
  { role: 1 },
  { unique: true, partialFilterExpression: { role: "admin" } }
);

const User = mongoose.model<IUser>("User", schema);
export default User;
