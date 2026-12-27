import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "@/shared/components/layout/Navbar";
import { Footer } from "@/shared/components/layout/Footer";

export const RootLayout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
      <Toaster richColors position="top-center" />
    </div>
  );
};