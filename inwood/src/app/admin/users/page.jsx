"use client";
import { BACKEND } from "@/app/config";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function UsersPage() {
  // const users = [
  //   { id: 1, name: "Ali Khan", email: "ali@example.com", role: "Customer" },
  //   { id: 2, name: "Sara Malik", email: "sara@example.com", role: "Customer" },
  //   { id: 3, name: "Admin", email: "admin@furniturapp.com", role: "Admin" },
  // ];

  const [users, setUsers] = useState([]);

  const fetchUsers = async() => {
    try {
      const response = await axios.get(`${BACKEND}/api/auth/all`);
      setUsers(response.data.users);
    } catch (error) {
      toast.error(error);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, [users])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text">Users</h1>
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text">
              <th className="p-3">#</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u._id} className="border-b hover:bg-gray-50 text">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
