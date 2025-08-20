// const express = require("express");
import express from "express";
import dotenv from "dotenv"; //by importing this the const PORT  will be defined
import cookieParser from "cookie-parser"; //allow to parse the cookie (auth.middleware)
import cors from "cors";

import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";


import { connectDB } from "./lib/db.js";

dotenv.config()  //to call the const PORT environment
const app = express();


const PORT = process.env.PORT;  //trying to replace 5001 with PORT


app.use(express.json()); //extract the json data out of body (from auth.controller.js)
app.use(cookieParser());

//set this
app.use(
    cors({
        origin:"http://localhost:5173",
        credentials: true,
    })
);

app.use("/api/auth",authRoutes);  // authentication
app.use("/api/message",messageRoutes) ; //for message authentication

app.listen(PORT, () => {
    console.log("server is running on PORT:" + PORT);
    connectDB()
});

// app.listen(5001, 'localhost', () => {
//     console.log("Server is running on http://localhost:5001");
//     connectDB()
//   });
  