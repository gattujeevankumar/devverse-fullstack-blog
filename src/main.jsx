import React from "react";
import ReactDOM from "react-dom/client";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

import "./index.css";

import App from "./App";

import Login from "./pages/Login";

import CreateBlog from "./pages/CreateBlog";

import Dashboard from "./pages/Dashboard";

import BlogDetails from "./pages/BlogDetails";

import EditBlog from "./pages/EditBlog";

ReactDOM.createRoot(
  document.getElementById("root")
).render(

  <React.StrictMode>

    <BrowserRouter>

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={<App />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Create Blog */}
        <Route
          path="/create"
          element={<CreateBlog />}
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Blog Details */}
        <Route
          path="/blog/:id"
          element={<BlogDetails />}
        />

        {/* Edit Blog */}
        <Route
          path="/edit/:id"
          element={<EditBlog />}
        />

      </Routes>

      {/* Toast Notifications */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
      />

    </BrowserRouter>

  </React.StrictMode>

);