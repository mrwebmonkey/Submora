import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Search, Menu } from "lucide-react";
import React from "react";

const categories = [
  "Web Apps",
  "Mobile Apps",
  "Games",
  "AI/ML Tools",
  "Design Tools",
  "E-Commerce",
  "Portfolios",
  "Educational",
  "Productivity",
  "Finance",
  "Entertainment",
  "Other",
];

export default function Navbar() {
  return (
    <nav className="fixed top-3 z-50 w-[92%] p-1 left-1/2 -translate-x-1/2 backdrop-blur-md bg-white/20 border-none rounded-full shadow-lg">
      <div className="max-w-screen-lg mx-auto px-4 py-2 flex items-center justify-between gap-2 md:gap-4">
        {/* Left side: Logo + Category */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Logo */}
          <div className="text-black text-xl md:text-2xl font-bold tracking-wide">
            WS
          </div>

          {/* Category Dropdown */}
          <Popover>
            <PopoverTrigger asChild>
              <button className="text-black text-sm md:text-md px-2 py-1 hover:bg-white/10 rounded-lg transition">
                Categories
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              className="w-[90vw] md:w-[600px] bg-white/20 backdrop-blur-lg text-black rounded-xl shadow-xl border-none"
            >
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4">
                {categories.map((category) => (
                  <div
                    key={category}
                    className="cursor-pointer hover:text-black/80 hover:underline font-medium text-base transition"
                  >
                    {category}
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Search Bar */}
        <div className="flex-1 mx-2 md:mx-4 max-w-md hidden md:block">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black w-4 h-4" />
            <input
              type="text"
              placeholder="Search projects..."
              className="w-full pl-10 py-2 rounded-full text-black text-sm bg-transparent border-black-2 placeholder:text-black/30 backdrop-blur-lg"
            />
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-black text-sm px-3 py-1 hover:bg-white/10 rounded-lg transition">
            About
          </button>
          <button className="text-black text-sm px-3 py-1 hover:bg-white/10 rounded-lg transition">
            SignIn
          </button>
        </div>

        {/* Submit Website Button */}
        <button className="hidden md:block bg-white text-black font-semibold text-sm px-4 py-2 p-1.5 rounded-md hover:bg-white/80 transition shadow-md">
          Submit Website
        </button>

        {/* Mobile Menu Icon (Optional) */}
        <button className="md:hidden text-black">
          <Menu size={20} />
        </button>
      </div>
    </nav>
  );
}
