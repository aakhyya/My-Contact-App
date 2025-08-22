import express from 'express';
import dotenv from 'dotenv';
import contactroutes from './routes/contactroutes.js';
import userroutes from './routes/userroutes.js';
import errorhandler from './middleware/errorhandler.js';
import connectDB from './config/dbConnection.js';

dotenv.config();
const port=process.env.PORT || 8000;


const app=express();

connectDB();
app.use(express.json());
app.use('/api/contacts', contactroutes);
app.use('/api/users', userroutes);
app.use(errorhandler);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
})