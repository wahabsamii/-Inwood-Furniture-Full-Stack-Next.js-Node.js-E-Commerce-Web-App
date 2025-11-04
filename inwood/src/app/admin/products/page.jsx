"use client";
import { BACKEND } from "@/app/config";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function ProductsPage() {
  // const products = [
  //   { id: 1, name: "Wooden Chair", price: 120, stock: 25 },
  //   { id: 2, name: "Modern Sofa", price: 899, stock: 10 },
  //   { id: 3, name: "Office Table", price: 499, stock: 15 },
  // ];

  const [products, setProducts] = useState([]);

  const fetchProducts = async() => {
    try {
      const res = await axios.get(`${BACKEND}/api/product/all`);
      setProducts(res.data.products);
    } catch (error) {
      toast.error(error.message)
    }
  }

  const deleteProduct = async(id) => {
    try {
      const res = await axios.delete(`${BACKEND}/api/product/${id}`);
      if (res.data.success) {
        toast.success(res.data.message)
      }
    } catch (error) {
      toast.error(error)
    }
  }

  useEffect(() => {
    fetchProducts();
  }, [products]);
  return (
    <div>
      <div className="flex flex-row justify-between items-center mb-5">
      <h1 className="text-2xl font-bold mb-4 text">Products</h1>
      <Link href={'/admin/add-product'} className="text bg-black px-4 py-2 rounded-md text-white">Add Product</Link>
      
      </div>
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text">
              <th className="p-3">#</th>
              <th className="p-3">Name</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, index) => (
              <tr key={p.id} className="border-b hover:bg-gray-50 text">
                <td className="p-3">{index + 1}</td>
                <td className="p-3">{p.name}</td>
                <td className="p-3">${p.price}</td>
                <td className="p-3">{p.quantity}</td>
                <td disab><span aria-disabled  className=" text-red-400 ml-3 cursor-pointer"  title="This functionality is disabled now">Delete</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
