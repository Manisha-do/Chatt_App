import User from "../models/user.model.js";
import Message from "../models/message.model.js";

import cloudinary from "../lib/cloudinary.js";
// import { getReceiverSocketId, io } from "../lib/socket.js";

export const getUsersForSidebar = async (req, res) => { //this route has been protected
  try {
    const loggedInUserId = req.user._id;

    //it tells the mongoose that you should find all the users but do not find the currently logged in users. & fatch everything except the password
    const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");

    res.status(200).json(filteredUsers);

  } catch (error) {
    console.error("Error in getUsersForSidebar: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};


//see the messages
export const getMessages = async (req, res) => {
  try {
    const { id: userToChatId } = req.params; //changing the id to userToChatId
    const myId = req.user._id;

    const messages = await Message.find({ //find all the messages where i'm the sender or other user is the sender
      $or: [
        { senderId: myId, receiverId: userToChatId },
        { senderId: userToChatId, receiverId: myId },
      ],
    });

    res.status(200).json(messages); //like to return all the messages
    
  } catch (error) {
    console.log("Error in getMessages controller: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};



//to send messages (it could be either text or image)
export const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;  //grab the text & image from the req.body
    const { id: receiverId } = req.params; //grab the receiver id from the req.params
    const senderId = req.user._id; //senderId -> me

    //like to check user is passing an image or not
    let imageUrl;
    if (image) {
      // Upload base64 image to cloudinary
      const uploadResponse = await cloudinary.uploader.upload(image); // the uploaded image store in the cloudinary
      imageUrl = uploadResponse.secure_url; //give us the response , then we will take the secure url and assign it to this image url
    }

    //like to check user is passing a text or not
    const newMessage = new Message({
      senderId,
      receiverId,
      text,
      image: imageUrl,
    });

    await newMessage.save(); // the uploaded documents are being save in the database

    //todo : realtimefunctionality goes here => socket.io
    // const receiverSocketId = getReceiverSocketId(receiverId);
    // if (receiverSocketId) {
    //   io.to(receiverSocketId).emit("newMessage", newMessage);
    // }

    res.status(201).json(newMessage); //a resource has been created,can just send this new message back to the client


  } catch (error) {
    console.log("Error in sendMessage controller: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};