import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import React from "react";

export default function Main() {

    return (
    <div className="flex">
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-6 bg-gray-100 text-black">
        <h1 className="text-2xl font-bold">Main Content</h1>
      </div>

    </div>
  );
}