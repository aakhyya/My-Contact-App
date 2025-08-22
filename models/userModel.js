import mongoose from "mongoose";

const userSchema= mongoose.Schema({
    Username:{
        type:String,
        required:[true,"Please add the username"]
    },
    email:{
        type:String,
        required:[true,"Please add the email address"],
        unique:[true,"Email address already taken"]
    },
    password:{
        type:String,
        required:[true,"Please enter passowrd"],
    },
},
{
    timestamps:true,
})

export default mongoose.model("Users",userSchema);