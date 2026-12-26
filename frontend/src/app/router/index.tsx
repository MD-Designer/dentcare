import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "../layouts/RootLayout";
import HomePage from "@/pages/HomePage";
import DoctorsPage from "@/pages/DoctorsPage";
import BookingPage from "@/pages/BookingPage";
import AppointmentsPage from "@/pages/AppointmentsPage";
import NotfoundPage from "@/pages/NotfoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "doctors", element: <DoctorsPage /> },
      { path: "booking", element: <BookingPage /> },
      { path: "appointments", element: <AppointmentsPage /> },
      { path: "*", element: <NotfoundPage /> },
    ],
  },
]);
