import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "../layouts/RootLayout";
import ErrorPage from "@/pages/ErrorPage";
import { ProtectedRoute } from "@/features/auth";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <RootLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          lazy: async () => ({
            Component: (await import("@/pages/HomePage")).default,
          }),
        },
        {
          path: "doctors",
          lazy: async () => ({
            Component: (await import("@/pages/DoctorsPage")).default,
          }),
        },
        {
          path: "booking",
          lazy: async () => ({
            Component: (await import("@/pages/BookingPage")).default,
          }),
        },
        {
          path: "login",
          lazy: async () => ({
            Component: (await import("@/pages/LoginPage")).default,
          }),
        },
        {
          element: <ProtectedRoute />,
          children: [
            {
              path: "appointments",
              lazy: async () => ({
                Component: (await import("@/pages/AppointmentsPage")).default,
              }),
            },
          ],
        },
        {
          path: "*",
          lazy: async () => ({
            Component: (await import("@/pages/NotFoundPage")).default,
          }),
        },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);