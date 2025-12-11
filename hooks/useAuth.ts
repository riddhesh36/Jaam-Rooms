"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch("/api/auth/me", { cache: "no-store" });
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    } catch (error) {
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const login = () => {
    router.push("/login");
  };

  const logout = () => {
    // Clear authentication state immediately
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem("onboardingData");
    // Redirect to home page - middleware will handle auth checking
    window.location.href = "/api/auth/logout";
  };


  return {
    isAuthenticated,
    user,
    loading,
    login,
    logout,
  };
}

