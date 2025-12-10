"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { CreateRoomForm } from "@/components/rooms/CreateRoomForm";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";

export default function CreateRoomPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (searchParams.get("created") === "true") {
      setShowSuccess(true);
      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    }
  }, [searchParams, router]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-h1 font-semibold text-gray-950 mb-2">
            Create a Room
          </h1>
          <p className="text-body text-gray-400 mb-8">
            Start your own music room and invite others to jam together
          </p>

          <Card className="p-8">
            <AnimatePresence>
              {showSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h2 className="text-h2 font-semibold text-gray-950 mb-2">
                    Room Created!
                  </h2>
                  <p className="text-body text-gray-400">
                    Redirecting to your room...
                  </p>
                </motion.div>
              ) : (
                <CreateRoomForm />
              )}
            </AnimatePresence>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}

