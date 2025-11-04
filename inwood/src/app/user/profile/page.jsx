"use client";
import ProtectedRoute from "@/components/ProtectedRoute";
import UserSidebar from "@/components/UserSidebar";
import UserHeader from "@/components/UserHeader";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import axios from "axios";
import { BACKEND } from "@/app/config";
import { toast } from "react-toastify";

export default function ProfilePage() {
  const [ auth, setAuth ] = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    id: auth?.user?._id,
    name: auth?.user?.name || "",
    email: auth?.user?.email || "",
  });
  const [mobile, setMobile] = useState(true);
  
  const handleEdit = () => setIsEditing(true);
  const handleCancel = () => setIsEditing(false);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSave = async () => {
    try {
      const res = await axios.put(`${BACKEND}/api/auth/update`, formData);
      if (res.data.success) {
  setAuth({ ...auth, user: res.data.user });
  localStorage.setItem("user", JSON.stringify(res.data.user));
  toast.success("Profile updated successfully!");
  setIsEditing(false);
}
 else {
        toast.error(res.data.message || "Failed to update profile");
      }
    } catch (error) {
      toast.error("Something went wrong while updating profile");
    }
  };

  return (
    <ProtectedRoute role="user">
      <div className="flex">
        <UserSidebar mobile={mobile} setMobile={setMobile}/>
        <div className={`${mobile ? 'ml-40' : 'ml-16'} md:ml-64 flex-1 bg-gray-50 min-h-screen`}>
          <UserHeader mobile={mobile} setMobile={setMobile}/>
          <main className="p-2 pt-8 md:p-8 mt-16">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-[16px] md:text-xl font-bold text">My Profile</h1>
              {!isEditing && (
                <button
                  onClick={handleEdit}
                  className="bg-gray-900 text text-[12px] md:text-[18px] text-white px-4 py-2 rounded hover:bg-gray-800"
                >
                  Edit
                </button>
              )}
            </div>

            <div className="bg-white p-6 rounded shadow">
              {isEditing ? (
                <>
                  <div className="mb-4">
                    <label className="block font-semibold mb-1 text">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="border p-2 rounded w-full text"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block font-semibold mb-1 text">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="border p-2 rounded w-full text"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={handleSave}
                      className="bg-green-600 cursor-pointer text text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={handleCancel}
                      className="bg-gray-400 cursor-pointer text-white text px-4 py-2 rounded hover:bg-gray-500"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text"><strong>Name:</strong> {auth?.user?.name}</p>
                  <p className="text"><strong>Email:</strong> {auth?.user?.email}</p>
                  <p className="text"><strong>Joined:</strong> {auth?.user?.createdAt?.slice(0,10) || "—"}</p>
                </>
              )}
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
