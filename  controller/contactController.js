import AsyncHandler from 'express-async-handler';
import Contact from '../models/contactModels.js';

export const getContacts=AsyncHandler(async(req,res,next) => {
    const contacts= await Contact.find();
    res.status(200).json(contacts);
    next();
});
export const getContact=AsyncHandler(async(req,res,next) => {
    const contact= await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    res.status(200).json(contact);
    next();
});
export const createContact=AsyncHandler(async(req,res,next) => {
    console.log("This request body is",req.body);
    const {name,email,phone}=req.body;
    if(!name || !email || !phone){
        res.status(400);
        throw new Error("All the fields are mandatory!")
    }

    const contact=await Contact.create({
        name,
        email,
        phone,
    })
    res.status(201).json(contact);
    next();
});

export const updateContact=AsyncHandler(async(req,res,next) => {
    const contact =Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Conatct not found");
    }
    const updatecontact= await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );
    res.status(200).json(updatecontact);
    next();
});

export const DeleteContact=AsyncHandler(async(req,res,next) => {
    const contact =Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Conatct not found");
    }
    await Contact.findByIdAndDelete(req.params.id);
    res.status(200).json(contact);
    next();
});


