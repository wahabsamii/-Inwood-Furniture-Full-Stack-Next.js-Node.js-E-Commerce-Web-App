"use client"
import { BACKEND } from "@/app/config";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function CategoriesPage() {

  const [categories, setCategories] = useState([]);

  const allCategory = async() => {
    try {
      const response = await axios.get(`${BACKEND}/api/category/all`);
      setCategories(response.data.categories);
    } catch (error) {
      toast.error(error)
    }
  }

  useEffect(() => {
    allCategory();
  }, [categories])
  return (
    <div>
      <div className="flex flex-row justify-between items-center mb-5">
         <h1 className="text-2xl font-bold  text">Categories</h1>
      <Link href={'/admin/add-category'} className="text bg-black px-4 py-2 rounded-md text-white">Add Category</Link>
      
      </div>
     <div className="bg-white p-4 rounded-lg shadow-sm border">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text">
              <th className="p-3">#</th>
              <th className="p-3">Name</th>
              <th className="p-3">Image</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c, i) => (
              <tr key={c._id} className="border-b hover:bg-gray-50 text">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{c.name}</td>
                <td className="p-3">{c.products}<Image src={c.image} width={50} height={50}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
