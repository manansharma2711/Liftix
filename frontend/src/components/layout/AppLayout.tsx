import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";

export const AppLayout = () => (
  <div className="min-h-screen">
    <Navbar />
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <Outlet />
    </main>
  </div>
);
