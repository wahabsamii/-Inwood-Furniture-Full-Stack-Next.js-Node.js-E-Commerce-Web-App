import express from "express";
import { getAllUsers, Login, Logout, Register, UPDATEPROFILE } from "../controllers/authController.js";
import { isAdmin, requireSignIn } from "../middleware/authMiddleware.js";

const authRoute = express.Router();

authRoute.post('/register', Register);
authRoute.post('/login', Login);
authRoute.post('/logout', Logout);
authRoute.get('/all',requireSignIn, isAdmin, getAllUsers);
authRoute.put('/update',requireSignIn, UPDATEPROFILE);

export default authRoute;