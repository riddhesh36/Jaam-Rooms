"use client";

import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";
import { Music, Lock } from "lucide-react";

export default function RestrictedPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl w-full"
        >
          <Card className="p-12 text-center bg-gray-900 border-gray-800">
            <div className="mb-6 flex justify-center">
              <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center">
                <Lock className="w-10 h-10 text-gray-400" />
              </div>
            </div>

            <h1 className="text-h1 font-semibold text-white mb-4">
              You're missing out on the full Jam experience
            </h1>

            <p className="text-body text-gray-400 mb-8 max-w-md mx-auto">
              Jam Rooms requires Spotify Premium to join real-time rooms. But
              hey — we've curated something for you!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => router.push("/explore")}
                variant="primary"
                size="lg"
                className="bg-accent-primary text-black hover:bg-accent-primary/80"
              >
                Explore Playlists →
              </Button>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-800">
              <h2 className="text-h3 font-medium text-white mb-4">
                What you can do without Premium:
              </h2>
              <ul className="space-y-3 text-left max-w-md mx-auto">
                <li className="flex items-start gap-3 text-body text-gray-300">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Discover curated playlists</span>
                </li>
                <li className="flex items-start gap-3 text-body text-gray-300">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Browse room collections</span>
                </li>
                <li className="flex items-start gap-3 text-body text-gray-300">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Explore different genres and moods</span>
                </li>
              </ul>
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}

