import express from 'express';
import {registerUser,loginUser,currentUser} from '../ controller/userController.js';
import validateToken from "../middleware/validatetokenhandler.js";
const router=express.Router();

router.post('/register',registerUser);
router.post('/login',loginUser);
router.post('/current',currentUser,validateToken);

export default router;