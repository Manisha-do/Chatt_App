import { generateToken } from "../lib/util.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import cloudinary from "../lib/cloudinary.js";

export const signup = async (req,res) => {
    const { fullName,email,password } = req.body //able to make this work,go to index.js add the middleware
    try {

        if (!fullName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });

        }
        
        //hash password (we installed the package for this called as bcryptjs )
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be atleast 6 characters" });
        }

        const user = await User.findOne({email})

        if (user) return res.status(400).json({ message: "Email already exists"});

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        const newUser = new User({
            fullName,
            email,
            password:hashedPassword
        })

        if(newUser) {
            //generate jwt token here
            generateToken(newUser._id,res)
            await newUser.save();

            res.status(201).json ({
                _id: newUser._id,
                fullName: newUser.fullName,
                email: newUser.email,
                profilePic: newUser.profilePic,
            });
        } else {
            res.status(400).json({message: "Invalid user data" });
        }
    } catch (error) {

        console.log("Error in signup controller",error.message);
        res.status(500).json({ message: "Internal Server Error" });

    }
    // res.send("signup route");
};



// LOGIN (it only need email and password)
export const login = async (req,res) => {
    const { email, password } = req.body
    try {
        const user = await User.findOne({email})

        if(!user) {
            return res.status(400).json({message:"Invalid credentials"})
        }

        // if email existed , just checking the password is correct or not
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        generateToken(user._id,res)

        res.status(200).json({
            _id:user._id,
            fullName: user.fullName,
            email: user.email,
            profilePic: user.profilePic,

        })

    } catch (error) {
        console.log("Error in login controller",error.message);
        res.status(500).json({ message: "Internal Server Error"});
    }
    
};



export const logout = (req,res) => {
    try {
        res.cookie("jwt", "", {maxAge: 0});
        res.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
        console.log("Error in logout controller", error.message);
        res.status(500).json({ message: "Internal Server Error"});
    }
};


export const updateProfile = async(req,res) => { //we don't want to call the updateProfile function for every single user, so they should be authenticated
    try { 
        const { profilePic } = req.body; //user need to send us the picture
        const userId = req.user._id; //need to check which user is this 
    
        if (!profilePic) {
          return res.status(400).json({ message: "Profile pic is required" });
        }
        
        //cloudinary is just a bucket for our images not a db
        const uploadResponse = await cloudinary.uploader.upload(profilePic);

        //update the profile pic in the db for the user
        const updatedUser = await User.findByIdAndUpdate(
          userId,
          { profilePic: uploadResponse.secure_url },
          { new: true } //this give the latest image after the update being applied
        );
    
        res.status(200).json(updatedUser);

      } catch (error) {
        console.log("error in update profile:", error);
        res.status(500).json({ message: "Internal server error" });
      }
    
};


export const checkAuth = (req, res) => {
    try {
      res.status(200).json(req.user);
    } catch (error) {
      console.log("Error in checkAuth controller", error.message);
      res.status(500).json({ message: "Internal Server Error" });
    }
  };