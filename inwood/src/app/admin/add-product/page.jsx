"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND } from "@/app/config";
import { toast } from "react-toastify";

function AddProduct() {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    quantity: "",
    description: "",
    category: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const [categories, setCategories] = useState([]);

  const fetchCat = async () => {
    try {
      const res = await axios.get(`${BACKEND}/api/category/all`);
      setCategories(res.data.categories);
    } catch (error) {
      toast.error(error)
    }
  }

  useEffect(() => {
    fetchCat();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("price", formData.price);
      data.append("quantity", formData.quantity);
      data.append("description", formData.description);
      data.append("category", formData.category);
      data.append("image", formData.image);

      const res = await axios.post(`${BACKEND}/api/product/create`, data, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success("✅ Product Added Successfully!");
        setFormData({
          name: "",
          price: "",
          quantity: "",
          description: "",
          image: null,
        });
        setPreview(null);
      } else {
        toast.error(res.data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message ||
          "Network error — check backend connection!"
      );
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl text font-semibold mb-4 text-gray-800">
        Add New Product
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div  className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text text-gray-700 mb-1">Product Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name"
            required
            className="w-full border-2 text border-gray-300 rounded-md p-2 focus:border-gray-600 outline-none"
          />
          </div>
           <div>
        <label className="block text-gray-700 mb-1 text">Product Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
          className="w-full border-2 text border-gray-300 rounded-md p-2 focus:border-gray-600 outline-none"
        >
          <option value="">Select category</option>
          {categories.map((item) => (
            <option key={item._id} value={item._id}>
              {item.name}
            </option>
          ))}
        </select>
      </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text text-gray-700 mb-1">Price</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter price"
              required
              className="w-full border-2 text border-gray-300 rounded-md p-2 focus:border-gray-600 outline-none"
            />
          </div>
          <div>
            <label className="block text text-gray-700 mb-1">Quantity</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="Enter quantity"
              required
              className="w-full border-2 text border-gray-300 rounded-md p-2 focus:border-gray-600 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text text-gray-700 mb-1">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Write a short description"
            required
            className="w-full border-2 text border-gray-300 rounded-md p-2 h-24 focus:border-gray-600 outline-none resize-none"
          />
        </div>

        <div>
          <label className="block text text-gray-700 mb-1">Product Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            required
            className="w-full border-2 text border-gray-300 rounded-md p-2 cursor-pointer"
          />
          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="mt-3 w-32 h-32 object-cover rounded-lg border"
            />
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-gray-800 text text-white py-2 rounded-md hover:bg-gray-700 transition ${
            loading && "opacity-70 cursor-not-allowed"
          }`}
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
