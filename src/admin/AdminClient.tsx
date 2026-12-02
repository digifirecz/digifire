"use client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LoginRoute, AdminRoute } from "./AdminEntry";

/** Administrace běží jen v prohlížeči (vlastní směrování přes react-router). */
export default function AdminClient() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginRoute />} />
        <Route path="/admin/*" element={<AdminRoute />} />
      </Routes>
    </BrowserRouter>
  );
}
