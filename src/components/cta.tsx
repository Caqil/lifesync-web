"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Apple } from "lucide-react";

export function Cta() {
  return (
    <section className="py-32 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-violet-600/20 via-cyan-500/10 to-amber-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Start Organizing
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Your Life Today
            </span>
          </h2>
          <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
            Join thousands of people who use LifeSync Hub to build better
            habits, manage finances, and achieve their goals.
          </p>

          <a
            href="https://apps.apple.com/app/lifesync-hub/id6760733339"
            target="_blank"
          >
            <Button
              size="lg"
              className="bg-white text-black hover:bg-zinc-200 font-semibold px-10 h-14 text-base gap-2.5 rounded-2xl"
            >
              <Apple className="h-5 w-5" />
              Download on the App Store
            </Button>
          </a>

          <p className="text-zinc-600 text-sm mt-6">
            Free to download. No account required. iOS 17+
          </p>
        </motion.div>
      </div>
    </section>
  );
}
