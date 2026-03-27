import { useState, useRef, useEffect } from "react";
import { Menu, X, Search, Bell } from "lucide-react";
import React from "react";
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        }
    }, []);


  return (
    <nav className="text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo, Site Title & Dropdown Menu */}
            <div className="flex-shrink-0 space-x-2 flex items-center">
                <img src="/aventisia.png" alt="MyLogo" className="h-10 w-auto object-contain block" />
                <a href="#" className="ml-2 text-xl font-bold">Worcspace</a>
                <div className="relative inline-block text-left" ref={dropdownRef}>
      
                    {/* Button */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="inline-flex w-full justify-center text-white gap-x-1.5 rounded-md px-3 py-2 text-sm font-semibold shadow-xs inset-ring-1 inset-ring-gray-300"
                    > Worcspace 1
                    <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true" class="-mr-1 size-5 text-gray-400">
                        <path d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" fill-rule="evenodd" />
                    </svg>
                    </button>

                    {/* Dropdown Menu */}
                    {open && (
                        <div id="dropdown-menu" className="absolute right-0 mt-2 w-48 border rounded-lg shadow-lg z-50">
                        <ul className="py-2 text-sm">
                            <li>
                            <a href="#" id="worcspace-1" className="block px-4 py-2">
                                Workspace 1
                            </a>
                            </li>
                            <li>
                            <a href="#" id="worcspace-2" className="block px-4 py-2">
                                Workspace 2
                            </a>
                            </li>
                            <li>
                            <a href="#" id="worcspace-3" className="block px-4 py-2">
                                Worcspace 3
                            </a>
                            </li>
                            <li>
                            <a href="#" id="worcspace-4" className="block px-4 py-2">
                                Worcspace 4
                            </a>
                            </li>
                        </ul>
                        </div>
                    )}
                    </div>
            </div>
          

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex items-center rounded-lg px-3 py-1" id="search">
            <Search className="w-5 h-5" />
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 max-w-md h-10 px-4 rounded-lg bg-transparent outline-none text-sm w-full"
            />
          </div>

          {/* Menu Items (Desktop) */}
          <div className="hidden md:flex space-x-6">
            {/* Notification Button */}
                <button  id="notification" className="relative p-0 m-0 leading-none border-none bg-transparent">
                <Bell size={22} className="block" />
                
                {/* <span className="absolute -top-1 -right-1 bg-red-500 text-[10px] px-1 rounded-full leading-none">
                    3
                </span> */}
                </button>
            {/* Avatar Button */}
                <button
                    id="avatar"
                    className="p-0 m-0 leading-none rounded-full overflow-hidden flex items-center justify-center w-10 h-10 bg-gray-700 text-white"
                    >
                    <a
                        href="#"
                        className="w-full h-full flex items-center justify-center"
                    >
                        GK
                    </a>
                </button>
            
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4">
          
          {/* Search (Mobile) */}
          <div className="flex items-center rounded-lg px-3 py-2 mb-3">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none px-2 text-sm text-white placeholder-gray-400 w-full"
            />
          </div>
          <div className="space-y-3 justify-center items-center">
            {/* Notification Button */}
                <button id="notification" className="relative p-0 m-0 leading-none border-none bg-transparent">
                    <Bell size={22} className="block" />
                
                {/* <span className="absolute -top-1 -right-1 bg-red-500 text-[10px] px-1 rounded-full leading-none">
                    3
                </span> */}
                </button>
            {/* Avatar Button */}
                <button
                    id="avatar"
                    className="p-0 m-0 leading-none rounded-full overflow-hidden flex items-center justify-center w-10 h-10 bg-gray-700 text-white"
                    >
                    <a
                        href="#"
                        className="w-full h-full flex items-center justify-center"
                    >
                        GK
                    </a>
                </button>
            
          </div>
        </div>
      )}
    </nav>
  );
}