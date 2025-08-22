import mongoose from "mongoose";

const contactSchema=mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please add the Contact name"]
    },
    email:{
        type:String,
        required:[true,"Please add the Contact email address"]
    },
    phone:{
        type:String,
        required:[true,"Please add the Contact phone Number"]
    },
  },
  {
    timestamps:true,
  }
);

export default mongoose.model("Contact",contactSchema);