"use client";
import dynamic from "next/dynamic";

const AdminClient = dynamic(() => import("./AdminClient"), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-ink" />,
});

export default function AdminShell() {
  return <AdminClient />;
}
