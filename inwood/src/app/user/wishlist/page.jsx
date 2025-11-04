// app/dashboard/user/wishlist/page.jsx
import ProtectedRoute from "@/components/ProtectedRoute";
import UserSidebar from "@/components/UserSidebar";
import UserHeader from "@/components/UserHeader";

export default function WishlistPage() {
  const wishlist = [
    { id: 1, name: "Luxury Chair" },
    { id: 2, name: "Stylish Lamp" },
  ];

  return (
    <ProtectedRoute role="user">
      <div className="flex">
        <UserSidebar />
        <div className="ml-64 flex-1 bg-gray-50 min-h-screen">
          <UserHeader />
          <main className="p-8 mt-16">
            <h1 className="text-xl font-bold mb-4">My Wishlist</h1>
            <ul className="space-y-3">
              {wishlist.map((item) => (
                <li key={item.id} className="bg-white p-4 rounded shadow">
                  {item.name}
                </li>
              ))}
            </ul>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
