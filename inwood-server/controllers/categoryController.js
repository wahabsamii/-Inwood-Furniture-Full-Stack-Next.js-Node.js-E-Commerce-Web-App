import {v2 as cloudinary} from 'cloudinary';
import Category from '../models/Category.js';

export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const image = req.file;

    if (!name || !image) {
      return res.status(400).json({ success: false, message: "Name and image are required" });
    }

    // Upload image to Cloudinary
    const uploadedImage = await cloudinary.uploader.upload(image.path, {
      resource_type: "image",
    });

    // ✅ FIXED: Removed "new" before Category.create
    const newCategory = await Category.create({
      name,
      image: uploadedImage.secure_url,
    });

    return res.status(201).json({
      success: true,
      message: "Category added successfully",
      data: newCategory,
    });
  } catch (error) {
    console.error("Error creating category:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};


export const DeleteProduct = async(req,res) => {
    const {id} = req.params;
    try {
        const deleteProduct = await Category.findByIdAndDelete(id);
        return res.json({success: true, message: 'Product Deleted'});
    } catch (error) {
        return res.json({success: false, message: 'Server Error'});
    }
}

export const getAll = async(req, res) => {
  
    try {
        const categories = await Category.find();
        return res.json({success: true, categories})
    } catch (error) {
        return res.json({success: false, message: error.message})
    }
}

export const getByName = async(req,res) => {
  const {name} = req.params;
  try {
    const category = await Category.findOne({name: name});
    return res.json({success: true, category});
  } catch (error) {
    res.json({success: false, message: error})
  }
}