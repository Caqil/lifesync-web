"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "7", label: "Modules", suffix: "" },
  { value: "21", label: "Languages", suffix: "" },
  { value: "60", label: "Currencies", suffix: "+" },
  { value: "0", label: "Data Collected", suffix: "" },
];

export function Stats() {
  return (
    <section className="py-20 border-y border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent">
                {stat.value}
                {stat.suffix}
              </p>
              <p className="text-sm text-zinc-500 mt-2 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
