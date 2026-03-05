import { createBrowserRouter } from "react-router-dom";
import { GuestRoute } from "./GuestRoute";
import { ProtectedRoute } from "./ProtectedRoute";
import { AdminRoute } from "./AdminRoute";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { RegisterPage } from "@/features/auth/pages/RegisterPage";
import { Layout } from "@/components/shared/Layout";
import { HomePage } from "@/features/books/pages/HomePage";
import { SearchPage } from "@/features/books/pages/SearchPage";
import { BookDetailPage } from "@/features/books/pages/BookDetailPage";
import { CategoryPage } from "@/features/books/pages/CategoryPage";
import { BookByAuthorPage } from "@/features/books/pages/BookByAuthorPage";
import { CartPage } from "@/features/cart/pages/CartPage";
import { CheckoutPage } from "@/features/cart/pages/CheckoutPage";
import { SuccessPage } from "@/features/cart/pages/SuccessPage";
import { ProfilePage } from "@/features/profile/pages/ProfilePage";
import { DashboardPage } from "@/features/admin/pages/DashboardPage";
import { AddBookPage } from "@/features/admin/pages/AddBookPage";
import { EditBookPage } from "@/features/admin/pages/EditBookPage";
import { PreviewBookPage } from "@/features/admin/pages/PreviewBookPage";

export const router = createBrowserRouter([
  // Guest-only routes (redirect if logged in)
  {
    element: <GuestRoute />,
    children: [
      { path: "/login", element: <LoginPage /> },
      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },

  // Public routes (accessible by anyone)
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "search",
        element: <SearchPage />,
      },
      {
        path: "books/:id",
        element: <BookDetailPage />,
      },
      {
        path: "category",
        element: <CategoryPage />,
      },
      {
        path: "authors/:id/books",
        element: <BookByAuthorPage />,
      },

      // User-only routes
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "cart",
            element: <CartPage />,
          },
          {
            path: "checkout",
            element: <CheckoutPage />,
          },
          {
            path: "success",
            element: <SuccessPage />,
          },
          {
            path: "profile",
            element: <ProfilePage />,
          },
        ],
      },
    ],
  },

  // Admin-only routes
  {
    element: <AdminRoute />,
    children: [
      {
        path: "/admin/dashboard",
        element: <DashboardPage />,
      },
      {
        path: "/admin/books/add",
        element: <AddBookPage />,
      },
      {
        path: "/admin/books/:id/edit",
        element: <EditBookPage />,
      },
      {
        path: "/admin/books/:id/preview",
        element: <PreviewBookPage />,
      },
    ],
  },
]);
