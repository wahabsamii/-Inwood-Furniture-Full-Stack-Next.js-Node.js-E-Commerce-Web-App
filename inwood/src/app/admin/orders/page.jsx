"use client";
import { BACKEND } from "@/app/config";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function OrdersPage() {

  const [orders, setOrders] = useState([]);
  
  const fetchAll = async() => {
    try {
      const response = await axios.get(`${BACKEND}/api/order/all`);
      setOrders(response.data.orders);
    } catch (error) {
      toast.error(error)
    }
  }

  const handleChangeStatus = async(orderId, newStatus) => {
      try {
        const res = await axios.put(`${BACKEND}/api/order/update/${orderId}`, {status: newStatus});
        if (res.data.success) {
          toast.success('Order status updated!');
          setOrders((prevOrders) => 
          prevOrders.map((order) => order._id === orderId ? {...order, status: newStatus} : order));
        }else{
          toast.error("Feild to update order");
        }
      } catch (error) {
        toast.error("Error is updating..")
      }
  }

  useEffect(() => {fetchAll()}, []);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text">Orders</h1>
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text">
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Total</th>
              <th className="p-3">Date</th>
              <th className="p-3">Payment Method</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o, index) => (
              <tr key={index} className="border-b hover:bg-gray-50 text">
                <td className="p-3">{index + 1}</td>
                <td className="p-3">{o.name}</td>
                <td className="p-3">${o.totalAmount}</td>
                <td className="p-3">{new Date(o.createdAt).toLocaleString()}</td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 text-sm rounded-full ${
                      o.paymentMethod === "cod"
                        ? "bg-green-100 text-green-700"
                        : o.status === "stripe"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {o.paymentMethod}
                  </span>
                </td>
                <td className="p-3">
                 <select value={o.status} onChange={(e) => handleChangeStatus(o._id, e.target.value)}  className={`border rounded px-3 py-1 text-sm ${
                      o.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : o.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}>
                   <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                 </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
