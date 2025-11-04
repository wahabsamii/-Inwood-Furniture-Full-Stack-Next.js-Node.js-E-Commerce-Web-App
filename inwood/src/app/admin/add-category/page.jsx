"use client";
import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { BACKEND } from "@/app/config";

function AddCategory() {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !image) return toast.error("Please fill all fields!");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("image", image);

    try {
      setLoading(true);
      const res = await axios.post(`${BACKEND}/api/category/create`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        toast.success("Category added successfully!");
        setName("");
        setImage(null);
      } else {
        toast.error(res.data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to upload category!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-white shadow-md rounded-lg w-full max-w-lg mx-auto">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 text">
        Add New Category
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-medium mb-1 text">Name</label>
          <input
            type="text"
            placeholder="Category name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border text border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500"
          />
        </div>

        <div>
          <label className="block text text-gray-700 font-medium mb-1">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full border text border-gray-300 p-2 rounded-md focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-gray-800 text hover:bg-gray-700 text-white font-semibold px-4 py-2 rounded-md w-full"
        >
          {loading ? "Uploading..." : "Add Category"}
        </button>
      </form>
    </div>
  );
}

export default AddCategory;
