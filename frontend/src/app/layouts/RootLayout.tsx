import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "@/shared/components/layout/Navbar";

export const RootLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Toaster richColors position="top-center" />
    </>
  );
};