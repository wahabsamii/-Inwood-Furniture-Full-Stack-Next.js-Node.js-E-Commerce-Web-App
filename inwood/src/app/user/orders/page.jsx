"use client";
// app/dashboard/user/orders/page.jsx
import ProtectedRoute from "@/components/ProtectedRoute";
import UserSidebar from "@/components/UserSidebar";
import UserHeader from "@/components/UserHeader";
import { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND } from "@/app/config";
import { useAuth } from "@/context/AuthContext";
import { toast, ToastContainer } from "react-toastify";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [auth, setAuth] = useAuth();
  const [mobile, setMobile] = useState(true);
  
  useEffect(() => {
  if (auth?.user?.email) {
    fetchOrders();
  }
}, [auth]);

const fetchOrders = async () => {
  try {
    const res = await axios.post(`${BACKEND}/api/order/user`, { email: auth.user.email });
    // toast.success("Fetched orders:", res.data);
    setOrders(res.data.orders);
  } catch (error) {
    toast.error(error);
  }
};

  return (
    <ProtectedRoute role="user">
      <div className="flex">
        <UserSidebar mobile={mobile} setMobile={setMobile}/>
        <div className={`${mobile ? 'ml-40' : 'ml-16'} md:ml-64 flex-1 bg-gray-50 min-h-screen`}>
          <UserHeader mobile={mobile} setMobile={setMobile}/>
          <main className="p-8 mt-16">
            <ToastContainer />
            <h1 className="text-xl font-bold mb-4 text">My Orders</h1>
            <table className="w-full bg-white shadow rounded-lg">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-left text">#</th>
                  <th className="p-3 text-left text">Products</th>
                  <th className="p-3 text-left text">Total Amount</th>
                  <th className="p-3 text-left text">Order Date</th>
                  <th className="p-3 text-left text">Payment</th>
                  <th className="p-3 text-left text">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <tr key={order._id} className="border-b">
                    <td className="p-3 text">{index + 1}</td>
                    <td className="p-3 text">{order?.cart?.map((item) => (item.name)).join(", ")}</td>
                    <td className="p-3 text">$ {order?.totalAmount}</td>
                    <td className="p-3 text"> {new Date(order?.createdAt).toLocaleDateString()}</td>
                    <td className="p-3 text">{order?.paymentMethod === "stripe" ? <p className="bg-green-100 rounded-xl text-center">Payed</p> : <p className="bg-red-100 rounded-xl text-center">COD</p> }</td>
                    <td className="p-3 text">{order?.status === "pending" || "completed" ? <p className="bg-green-100 rounded-xl text-center">{order.status}</p> : <p className="bg-red-100 rounded-xl text-center">{order.status}</p> }</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
