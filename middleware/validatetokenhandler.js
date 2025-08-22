import AsyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";

const validateToken= AsyncHandler(async (req,res,next) =>{
    let token;
    let authHeader=req.headers.authorization || req.headers.Authorization;
    if(authHeader && authHeader.startsWith("Bearer")){
        token=authHeader.split(" ")[1];
        jwt.verify(token,process.env.ACCESS_TOKEN_SERECT,(err,decode)=>{
            if(err){
                res.status(401);
                throw new Error("User is not Authorized");
            }
            req.user=decode.user;
            next();
        });
    }
        if(!token){
            res.status(401);
            throw new Error("User is not Authorized or token expired");
        }

});

export default validateToken;
