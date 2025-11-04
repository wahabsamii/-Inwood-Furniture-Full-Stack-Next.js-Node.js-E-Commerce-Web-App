"use client";
import ProtectedRoute from "@/components/ProtectedRoute";
import UserSidebar from "@/components/UserSidebar";
import UserHeader from "@/components/UserHeader";
import { FaShoppingBag, FaMoneyBillWave, FaCalendarAlt, FaUserCircle } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND } from "../config";
import { toast } from "react-toastify";

export default function UserDashboard() {
  const [auth] = useAuth();
  const [mobile, setMobile] = useState(true);
  
  const [orders, setOrders] = useState([]);
    useEffect(() => {
    if (auth?.user?.email) {
      fetchOrders();
    }
  }, [auth]);

  const total = orders.reduce((acc, or) => acc + or.totalAmount, 0);
  
  
  const fetchOrders = async () => {
    try {
      const res = await axios.post(`${BACKEND}/api/order/user`, { email: auth?.user?.email }, {withCredentials: true});
      // toast.success("Fetched orders:", res.data);
      setOrders(res.data.orders );
    } catch (error) {
      toast.error(error);
    }
  };
  

  const stats = [
    {
      id: 1,
      title: "Total Orders",
      value: orders.length,
      icon: <FaShoppingBag className="text-blue-600 text-3xl" />,
      color: "bg-blue-100",
    },
    {
      id: 2,
      title: "Total Spent",
      value: `$ ${total}`,
      icon: <FaMoneyBillWave className="text-green-600 text-3xl" />,
      color: "bg-green-100",
    },
    {
      id: 3,
      title: "Joined",
      value: new Date(auth?.user?.createdAt).toLocaleDateString("en-US", {
        month: 'short',
        year: 'numeric'
      }),
      icon: <FaCalendarAlt className="text-orange-500 text-3xl" />,
      color: "bg-orange-100",
    },
    {
      id: 4,
      title: "Profile Status",
      value: "Verified",
      icon: <FaUserCircle className="text-purple-600 text-3xl" />,
      color: "bg-purple-100",
    },
  ];

  return (
    <ProtectedRoute role="user">
      <div className="flex">
        <UserSidebar mobile={mobile} setMobile={setMobile}/>
        <div className={`${mobile ? 'ml-40' : 'ml-16'} md:ml-64 flex-1 bg-gray-50 min-h-screen`}>
          <UserHeader mobile={mobile} setMobile={setMobile}/>
          <main className="p-8 mt-16">
            <h1 className="text-xl md:text-2xl font-bold mb-6 text-gray-800 text">User Dashboard</h1>

            {/* Stats Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  className={`flex items-center gap-4 p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition ${stat.color}`}
                >
                  <div className="p-3 bg-white rounded-full shadow-sm">{stat.icon}</div>
                  <div>
                    <p className="text-sm text-gray-500 text">{stat.title}</p>
                    <h2 className="text-sm md:text-xl font-semibold text-gray-800 text">{stat.value}</h2>
                  </div>
                </div>
              ))}
            </div>

            {/* Welcome Section */}
            {/* <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Welcome Back 👋</h2>
              <p className="text-gray-600">
                Here you can manage your <span className="font-semibold">orders</span>, check your{" "}
                <span className="font-semibold text">spending</span>, and update your{" "}
                <span className="font-semibold text">profile</span>.
              </p>
            </div> */}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
