import mongoose from "mongoose";

//userSchema is the 1st object
const userSchema = new mongoose.Schema( 
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    fullName: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    profilePic: {
      type: String,
      default: "",
    },
  },
  { timestamps: true } //for createdAt and updatedAt we create this 2nd object
);

const User = mongoose.model("User", userSchema);

export default User;