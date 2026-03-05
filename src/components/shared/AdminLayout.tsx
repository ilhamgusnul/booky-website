import { Outlet } from "react-router-dom";
import { Navbar } from "@/components/shared/Navbar";

export function AdminLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
