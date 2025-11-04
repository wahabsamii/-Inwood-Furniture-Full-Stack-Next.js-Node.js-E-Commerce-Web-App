import express from "express";
import { createCategory, DeleteProduct, getAll, getByName } from "../controllers/categoryController.js";
import upload from "../middleware/multer.js";
import { requireSignIn } from "../middleware/authMiddleware.js";

const categortRoute = express.Router();

categortRoute.post('/create',requireSignIn, upload.single("image"), createCategory);
categortRoute.post('/delete',requireSignIn, DeleteProduct);
categortRoute.get('/all', getAll);
categortRoute.get('/:name',requireSignIn, getByName)
export default categortRoute;