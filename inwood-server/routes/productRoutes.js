import express from "express";
import { createProduct, deleteById, getAll, GetProductById } from "../controllers/productController.js";
import upload from "../middleware/multer.js";
import { requireSignIn } from "../middleware/authMiddleware.js";

const productRoute = express.Router();

productRoute.post('/create',requireSignIn, upload.single('image'), createProduct);
productRoute.get('/all', getAll);
productRoute.get('/:id', GetProductById);
productRoute.delete('/:id',requireSignIn, deleteById);

export default productRoute;