"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { Music } from "lucide-react";

export const Header: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const router = useRouter();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  return (
    <header className="sticky top-0 z-30 bg-gray-50/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-accent-primary rounded-lg flex items-center justify-center text-black group-hover:rotate-12 transition-transform duration-300">
              <Music className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tighter">
              JAM<span className="text-accent-primary">ROOMS</span>.
            </span>
          </Link>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Button
                  onClick={() => router.push("/rooms/create")}
                  className="bg-accent-primary text-black hover:bg-accent-primary/80 font-bold border-none"
                  size="sm"
                >
                  Create Room
                </Button>
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-white font-bold hover:bg-gray-300 transition-colors ring-2 ring-transparent hover:ring-accent-primary"
                  >
                    {user?.given_name?.[0] || user?.email?.[0] || "U"}
                  </button>
                  {showDropdown && (
                    <div className="absolute right-0 mt-4 w-56 bg-gray-100 rounded-xl shadow-card border border-gray-300 overflow-hidden z-50">
                      <div className="px-4 py-3 border-b border-gray-300">
                        <p className="text-sm font-bold text-white">{user?.given_name || "User"}</p>
                        <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                      </div>
                      <Link
                        href="/rooms/create"
                        className="block px-4 py-3 text-sm text-gray-400 hover:text-white hover:bg-gray-200 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        Create Room
                      </Link>
                      <Link
                        href="/dashboard"
                        className="block px-4 py-3 text-sm text-gray-400 hover:text-white hover:bg-gray-200 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        Dashboard
                      </Link>
                      <button
                        onClick={() => {
                          logout();
                          setShowDropdown(false);
                        }}
                        className="w-full text-left px-4 py-3 text-sm text-red-500 hover:bg-red-500/10 transition-colors font-medium"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Button onClick={() => router.push("/login")} className="bg-white text-black hover:bg-gray-200 font-bold border-none" size="sm">
                Login
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

