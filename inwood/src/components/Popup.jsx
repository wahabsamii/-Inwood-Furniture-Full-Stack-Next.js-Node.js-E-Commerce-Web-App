"use client";
import { BACKEND } from "@/app/config";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { toast } from "react-toastify";

export default function Popup({ isOpenpopup, setIsOpenpopup }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [auth, setAuth] = useAuth()

  const handleUser = () =>{
    setEmail('jhonsmith0@gmail.com');
    setPassword('jhonsmith0')
  }
  const handleAdmin = () =>{
    setEmail('bronain@gmail.com');
    setPassword('bronain945')
  }
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = isLogin ? `${BACKEND}/api/auth/login` : `${BACKEND}/api/auth/register`;

      const payload = isLogin ? { email, password } : { name, email, password };

      const res = await axios.post(url, payload, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(isLogin ? "Login Successful!" : "Account Created!");
        if (isLogin && res.data.user) {
          localStorage.setItem("user", JSON.stringify(res.data.user));
          setAuth({user: JSON.stringify(res.data.user)})
          window.location.reload()
        }

        setIsOpenpopup(false);
      } else {
        toast.error(res.data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message ||
          "Network error — check backend connection!"
      );
    }
  };

  return (
    <div className="flex flex-col items-center justify-center">
      {isOpenpopup && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
          onClick={() => setIsOpenpopup(false)}
        >
          <div
            className="bg-white rounded-xl shadow-lg p-8 w-[90%] max-w-md relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsOpenpopup(false)}
              className="absolute cursor-pointer top-3 right-3 text-gray-500 hover:text-black"
            >
              <FaTimes />
            </button>

            <div className="mb-4">
              <button onClick={() => handleAdmin()} className="bg-black text py-2 px-4 rounded-full text-white cursor-pointer">Admin</button>
              <button  onClick={() => handleUser()}  className="bg-black text py-2 px-4 rounded-full text-white ml-2 cursor-pointer">User</button>
            </div>

            <h2 className="text-2xl text font-semibold mb-4 text-gray-800">
              {isLogin ? "Login" : "Register"}
            </h2>

            <p className="text-gray-600 mb-6 text">
              Enter your {isLogin ? "login" : "registration"} details
            </p>

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="p-2 mb-2 border-2 text border-gray-400 w-full rounded-sm"
                  required
                />
              )}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="p-2 mb-2 border-2 text border-gray-400 w-full rounded-sm"
                required
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="p-2 mb-4 border-2 text border-gray-400 w-full rounded-sm"
                required
              />

              <button
                type="submit"
                className="px-4 py-2 w-full text bg-gray-800 text-white rounded-md hover:bg-gray-700"
              >
                {isLogin ? "Login" : "Register"}
              </button>
            </form>

            <p
              onClick={() => setIsLogin(!isLogin)}
              className="text-center mt-4 text cursor-pointer text-gray-700"
            >
              {isLogin
                ? "Don't have an account? "
                : "Already have an account? "}
              <span className="text-gray-500 text">
                {isLogin ? "Register" : "Login"}
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
