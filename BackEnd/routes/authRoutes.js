import express from 'express';
import { logout, register } from '../controllers/authcontroller.js';
import { login } from '../controllers/authcontroller.js';


const authRouter = express.Router();

authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/logout', logout);


export default authRouter;
// This file defines the authentication routes for user registration, login, and logout.