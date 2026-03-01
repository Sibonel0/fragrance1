"use client";

import { Search, ShoppingBag, User, Menu } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import SearchOverlay from "./SearchOverlay";

export function Header() {
  //SearchOverlay state control
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const router = useRouter();

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <h1 className="text-2xl tracking-wider">ESSENCE</h1>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <a
                href="/products"
                className="text-sm hover:opacity-70 transition-opacity"
              >
                New Arrivals
              </a>
              <a
                href="#"
                className="text-sm hover:opacity-70 transition-opacity"
              >
                Women
              </a>
              <a
                href="#"
                className="text-sm hover:opacity-70 transition-opacity"
              >
                Men
              </a>
              {/* <a
                href="/login"
                className="text-sm hover:opacity-70 transition-opacity"
              >
                Collections
              </a> */}
              <a
                href="#"
                className="text-sm hover:opacity-70 transition-opacity"
              >
                About
              </a>
            </nav>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search className="w-5 h-5" />
            </button>
            {isSearchOpen && (
              <SearchOverlay onClose={() => setIsSearchOpen(false)} />
            )}
            <button
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              onClick={() => router.push("/login")}
            >
              <User className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-black rounded-full"></span>
            </button>
            <button
              className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
              onClick={() => router.push("/")}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
