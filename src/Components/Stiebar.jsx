import React from "react";

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-white shadow-md flex flex-col border-r border-gray-200">
      {/* Logo */}
      <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-200">
        <div className="w-6 h-6 border-2 border-black rounded-full"></div>
        <h1 className="text-lg text-black font-semibold">
          Dashboard<span className=" text-black text-sm">.v01</span>
        </h1>
      </div>

      {/* Menu */}
      <nav className="flex flex-col mt-5  gap-[40px]">
        <button className="text-black">Deshboard</button>
        <button className="text-black">Product</button>
        <button className="text-black">Income</button>
        <button className="text-black">Promote</button>
        <button className="text-black">Help</button>
      </nav>
    </div>
  );
};

export default Sidebar;
