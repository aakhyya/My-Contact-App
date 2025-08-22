import AsyncHandler from "express-async-handler";
import users from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser=AsyncHandler(async (req,res) =>{
    const {Username,email,password}=req.body;
    if(!Username || !email || !password){
        res.status(400);
        throw new Error("All fiels are mandatory!");
    }
    const userAvaiable=await users.findOne({email});
    if(userAvaiable){
        res.status(400);
        throw new Error("user already registered");
    }

     //hashed password
     const hashedPassword = await bcrypt.hash(password,10);
     const user=await users.create({
        Username,
        email,
        password: hashedPassword,
     });
     if(user){
        res.status(201);
        res.json({id:user.id, email:user.email});
     }else{
        res.status(400);
        throw new Error("User data is not valid ");
     }
    res.json({message:"Register the user"});
});
export const loginUser=AsyncHandler(async (req,res) =>{
    const {password , email}= req.body;
    if(!email || !password){
        res.status(400);
        throw new Error("All field are manadatory!");
    }
    const newuser=await users.findOne({email});
    //compare password with hashedPassword
    if(newuser && (await bcrypt.compare(password,newuser.password))){
        const accessToken= jwt.sign({
           user:{
            Username:newuser.Username,
            email:newuser.email,
            id:newuser.id,
           }
        },
        process.env.ACCESS_TOKEN_SERECT, 
        {
            expiresIn:"1m",
        }
    );
      res.status(200).json({accessToken});
}
    else{
        res.status(401);
        throw new Error("email or passord is not valid");
    }
});
export const currentUser=AsyncHandler(async (req,res) =>{
    res.json(req.user);
});