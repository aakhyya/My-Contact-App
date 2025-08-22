import express from 'express';
import {getContacts,getContact,
        createContact,updateContact,
                      DeleteContact} from '../ controller/contactController.js';
const router=express.Router();

router.get('/',getContacts);
router.post('/',createContact);
router.delete('/:id',DeleteContact);
router.put('/:id',updateContact);
router.get('/:id',getContact);

export default router;
