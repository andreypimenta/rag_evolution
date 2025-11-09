'use client'
import Sidebar from "@/components/dashboard/Sidebar";
import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { bootstrap, user } = useAuth();
  useEffect(() => { bootstrap(); }, []);
  // Simple guard (redirect could be added)
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 min-h-screen bg-background">{children}</div>
    </div>
  );
}
