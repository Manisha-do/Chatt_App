import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const protectRoute = async (req, res, next) => {
  try {
    const token = req.cookies.jwt; //call it inside the util.js file 

    if (!token) {
      return res.status(401).json({ message: "Unauthorized - No Token Provided" });
    }


    //to decode the cookies (with private key i.e process.env.JWT_SECRET)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized - Invalid Token" });
    }


    //Finding the user in the db except the password (though we don't want to send the password to the client)
    const user = await User.findById(decoded.userId).select("-password");


    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    //now user is authenticated
    req.user = user;

    next();
    
  } catch (error) {
    console.log("Error in protectRoute middleware: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};