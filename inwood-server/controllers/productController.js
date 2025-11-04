import {v2 as cloudinary} from "cloudinary";
import Product from "../models/Product.js";

export const createProduct = async(req, res) => {
    const {name, price, description,quantity, category} = req.body;
    console.log(name, price, description,quantity, category);
    
    const image = req.file;
    try {
         if (!name || !price || !description || !quantity || !category) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: "Image is required" });
    }

        const UploadImage = await cloudinary.uploader.upload(image.path, {resource_type: 'image'});
        const Imageurl = UploadImage.secure_url;
        const newProduct = new Product({
            name,
            description,
            price,
            quantity,
            category,
            image: Imageurl
        });

        await newProduct.save();
        return res.json({success: true, message: 'Product Uploaded'});
    } catch (error) {
        return res.json({success: false, message: 'Server Error'});
    }
}

export const getAll = async(req,res) => {
   
    try {
        const products = await Product.find();
        return res.json({success: true, products});
    } catch (error) {
        return res.json({success: false, message: 'Server Error'});
    }
}

export const GetProductById = async(req,res) => {
    const {id} = req.params;
    try {
        const product = await Product.findOne({_id: id});
        return res.json({success: true, product})
    } catch (error) {
        return res.json({success: false, message: "Server Error"});
    }
}

export const deleteById = async(req,res) => {
    const { id } = req.params;
    try {
        const res = await Product.findByIdAndDelete(id);
        if (res) {
            return res.json({success: false, message: 'Product Deleted!'})
        }
    } catch (error) {
        return res.json({success: false, message: error.message})
    }
}