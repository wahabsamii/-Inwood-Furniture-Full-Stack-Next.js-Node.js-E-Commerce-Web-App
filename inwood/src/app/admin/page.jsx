"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { BACKEND } from "../config";
import { FaBoxOpen, FaShoppingCart, FaUsers, FaClock } from "react-icons/fa"; // ✅ added icons
import ProtectedRoute from "@/components/ProtectedRoute";

export default function DashboardPage() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  // ✅ Fetch Users
  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${BACKEND}/api/auth/all`);
      setUsers(response.data.users || []);
    } catch (error) {
      toast.error(error.message || "Failed to fetch users");
    }
  };

  // ✅ Fetch Products
  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${BACKEND}/api/product/all`);
      setProducts(res.data.products || []);
    } catch (error) {
      toast.error(error.message || "Failed to fetch products");
    }
  };

  // ✅ Fetch Orders
  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${BACKEND}/api/order/all`);
      setOrders(res.data.orders || []);
    } catch (error) {
      console.log("Order API not found or not ready yet");
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchProducts();
    fetchOrders();
  }, []);

  const stats = [
    {
      title: "Total Products",
      value: products.length,
      icon: <FaBoxOpen className="text-3xl text-blue-500" />,
      color: "bg-blue-50 border-blue-200",
    },
    {
      title: "Total Orders",
      value: orders.length || 0,
      icon: <FaShoppingCart className="text-3xl text-green-500" />,
      color: "bg-green-50 border-green-200",
    },
    {
      title: "Total Users",
      value: users.length,
      icon: <FaUsers className="text-3xl text-purple-500" />,
      color: "bg-purple-50 border-purple-200",
    },
    {
      title: "Pending Orders",
      value: orders.filter((o) => o.status === "pending").length || 0,
      icon: <FaClock className="text-3xl text-yellow-500" />,
      color: "bg-yellow-50 border-yellow-200",
    },
  ];

  return (
    <ProtectedRoute role={'admin'}>
    <div>
      <h1 className="text-2xl font-bold mb-4 text">Dashboard Overview</h1>
      <p className="text-gray-600 mb-6 text">
        Welcome to the Admin Panel — manage your furniture store easily.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className={`p-5 rounded-xl shadow-sm border transition-all duration-200 hover:shadow-md ${stat.color}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-500 text-sm text">{stat.title}</h3>
                <p className="text-2xl font-bold mt-1 text">{stat.value}</p>
              </div>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
    </ProtectedRoute>
  );
}


// "use client";
// import { useEffect, useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { BACKEND } from "../config";


// export default function DashboardPage() {
//   const [users, setUsers] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [orders, setOrders] = useState([]);

//   // ✅ Fetch Users
//   const fetchUsers = async () => {
//     try {
//       const response = await axios.get(`${BACKEND}/api/auth/all`);
//       setUsers(response.data.users || []);
//     } catch (error) {
//       toast.error(error.message || "Failed to fetch users");
//     }
//   };

//   // ✅ Fetch Products
//   const fetchProducts = async () => {
//     try {
//       const res = await axios.get(`${BACKEND}/api/product/all`);
//       setProducts(res.data.products || []);
//     } catch (error) {
//       toast.error(error.message || "Failed to fetch products");
//     }
//   };

//   // ✅ Fetch Orders (optional)
//   const fetchOrders = async () => {
//     try {
//       const res = await axios.get(`${BACKEND}/api/order/all`);
//       setOrders(res.data.orders || []);
//     } catch (error) {
//       console.log("Order API not found or not ready yet");
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//     fetchProducts();
//     fetchOrders();
//   }, []);

//   const stats = [
//     { title: "Total Products", value: products.length },
//     { title: "Total Orders", value: orders.length || 0 },
//     { title: "Total Users", value: users.length },
//     {
//       title: "Pending Orders",
//       value: orders.filter((o) => o.status === "pending").length || 0,
//     },
//   ];

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-4 text">Dashboard Overview</h1>
//       <p className="text-gray-600 mb-6 text">
//         Welcome to the Admin Panel — manage your furniture store easily.
//       </p>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         {stats.map((stat) => (
//           <div
//             key={stat.title}
//             className="p-5 bg-white rounded-xl shadow-sm border"
//           >
//             <h3 className="text-gray-500 text-sm text">{stat.title}</h3>
//             <p className="text-2xl font-bold mt-1 text">{stat.value}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
