"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Smartphone,
  Globe,
  Heart,
  Lock,
  Mic,
  Bell,
  Download,
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Privacy First",
    description: "All data stored locally on your device. Zero third-party SDKs.",
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
  {
    icon: Smartphone,
    title: "Native iOS",
    description: "Built with SwiftUI and SwiftData. No cross-platform compromises.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Globe,
    title: "21 Languages",
    description: "Localized in 21 languages including English, Indonesian, and more.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    icon: Heart,
    title: "HealthKit Sync",
    description: "Auto-track steps, exercise, sleep, and calories from Apple Health.",
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
  {
    icon: Lock,
    title: "Face ID Lock",
    description: "Protect your personal data with biometric authentication.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    icon: Mic,
    title: "Siri Shortcuts",
    description: "6 Siri shortcuts for hands-free habit tracking and more.",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    description: "Frequency-aware notifications and streak protection alerts.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: Download,
    title: "Backup & Export",
    description: "JSON backup, CSV export, and optional iCloud sync.",
    color: "text-teal-400",
    bg: "bg-teal-500/10",
  },
];

export function Features() {
  return (
    <section id="features" className="py-32 relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-violet-400 font-semibold text-sm tracking-wider uppercase mb-3">
            Why LifeSync Hub
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Built Different
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            No backend. No tracking. No compromise. Just a beautifully crafted
            iOS app that respects your privacy and works offline.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className="group relative p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <div
                className={`inline-flex p-2.5 rounded-xl ${feature.bg} mb-4`}
              >
                <feature.icon className={`h-5 w-5 ${feature.color}`} />
              </div>
              <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
