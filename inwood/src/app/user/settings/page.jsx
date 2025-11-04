// app/dashboard/user/settings/page.jsx
import ProtectedRoute from "@/components/ProtectedRoute";
import UserSidebar from "@/components/UserSidebar";
import UserHeader from "@/components/UserHeader";

export default function SettingsPage() {
  return (
    <ProtectedRoute role="user">
      <div className="flex">
        <UserSidebar />
        <div className="ml-64 flex-1 bg-gray-50 min-h-screen">
          <UserHeader />
          <main className="p-8 mt-16">
            <h1 className="text-xl font-bold mb-4">Settings</h1>
            <p>Here you can update your account preferences and notifications (dummy section).</p>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
