"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ children, role }) {
  const [auth] = useAuth();
  const router = useRouter();

  useEffect(() => {
    // No user? redirect to home
    if (!auth?.user) {
      router.push("/");
    } 
    // Role mismatch? redirect to home
    else if (role && auth.user.role !== role) {
      router.push("/");
    }
  }, [auth, router, role]);

  // Show loading while checking
  if (!auth?.user) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-600">
        Checking authentication...
      </div>
    );
  }

  return (
    <>
      {auth.user && (!role || auth.user.role === role) ? children : null}
    </>
  );
}
