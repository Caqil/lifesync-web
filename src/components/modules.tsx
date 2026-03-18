"use client";

import { motion } from "framer-motion";
import {
  CheckCircle,
  DollarSign,
  Timer,
  BookOpen,
  LayoutList,
  GraduationCap,
  Flame,
  TrendingUp,
  Calendar,
  Brain,
  Target,
  BarChart3,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const modules = [
  {
    name: "Habits",
    description:
      "Build consistency with smart tracking, streak protection, HealthKit sync, and challenge mode.",
    icon: CheckCircle,
    color: "from-green-500 to-emerald-600",
    textColor: "text-green-400",
    features: [
      "Checkmark, quantity & duration tracking",
      "Morning/Afternoon/Evening categories",
      "7-90 day challenge mode",
      "HealthKit auto-sync",
      "Streak protection notifications",
      "Templates for quick setup",
    ],
    highlights: [
      { icon: Flame, label: "Streak Tracking" },
      { icon: Target, label: "Challenge Mode" },
    ],
  },
  {
    name: "Finance",
    description:
      "Multi-account tracking with budgets, savings goals, recurring transactions, and detailed reports.",
    icon: DollarSign,
    color: "from-amber-500 to-orange-600",
    textColor: "text-amber-400",
    features: [
      "Multi-account (cash, bank, e-wallet)",
      "Monthly budgets with charts",
      "Savings goals with progress",
      "Recurring transactions",
      "Monthly reports",
      "60+ currencies auto-detected",
    ],
    highlights: [
      { icon: TrendingUp, label: "Budget Charts" },
      { icon: BarChart3, label: "Monthly Reports" },
    ],
  },
  {
    name: "Focus",
    description:
      "Pomodoro timer with customizable sessions, background support, ambient sounds, and productivity stats.",
    icon: Timer,
    color: "from-blue-500 to-indigo-600",
    textColor: "text-blue-400",
    features: [
      "Customizable Pomodoro timer",
      "Background timer support",
      "Session history & stats",
      "Ambient sounds",
      "Break reminders",
      "Productivity tracking",
    ],
    highlights: [
      { icon: Timer, label: "Pomodoro" },
      { icon: BarChart3, label: "Session Stats" },
    ],
  },
  {
    name: "Journal",
    description:
      "Rich daily entries with photos, voice memos, mood tracking, tags, and writing prompts.",
    icon: BookOpen,
    color: "from-purple-500 to-violet-600",
    textColor: "text-purple-400",
    features: [
      "Photos & voice memos",
      "5-level mood tracking",
      "Tags & favorites",
      "Writing prompts",
      "Mood insights & trends",
      "Multiple journals",
    ],
    highlights: [
      { icon: BookOpen, label: "Rich Entries" },
      { icon: Brain, label: "Mood Insights" },
    ],
  },
  {
    name: "Planner",
    description:
      "Tasks with subtasks, Eisenhower matrix, Kanban board, calendar views, and productivity analytics.",
    icon: LayoutList,
    color: "from-rose-500 to-pink-600",
    textColor: "text-rose-400",
    features: [
      "Tasks with subtasks & priorities",
      "Eisenhower priority matrix",
      "Kanban board view",
      "Calendar (month/week/agenda)",
      "Recurring tasks",
      "Productivity stats",
    ],
    highlights: [
      { icon: Calendar, label: "Calendar Views" },
      { icon: LayoutList, label: "Kanban Board" },
    ],
  },
  {
    name: "Study",
    description:
      "Flashcards with SM-2 spaced repetition, learn & review modes, streak tracking, and study heatmap.",
    icon: GraduationCap,
    color: "from-indigo-500 to-violet-600",
    textColor: "text-indigo-400",
    features: [
      "SM-2 spaced repetition",
      "Learn & Review modes",
      "Study streak & heatmap",
      "Per-deck analytics",
      "Session history",
      "Card difficulty tracking",
    ],
    highlights: [
      { icon: Brain, label: "Spaced Repetition" },
      { icon: BarChart3, label: "Study Heatmap" },
    ],
  },
];

export function Modules() {
  return (
    <section id="modules" className="py-32 relative">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-violet-400 font-semibold text-sm tracking-wider uppercase mb-3">
            7 Modules
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Everything You Need
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Six powerful modules plus a unified dashboard — designed to work
            together seamlessly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {modules.map((mod, i) => (
            <motion.div
              key={mod.name}
              className="relative group rounded-3xl border border-white/5 bg-white/[0.02] p-8 hover:border-white/10 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="flex items-start gap-5 mb-6">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${mod.color}`}
                >
                  <mod.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">{mod.name}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-5">
                {mod.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-2 text-sm text-zinc-400"
                  >
                    <CheckCircle
                      className={`h-3.5 w-3.5 ${mod.textColor} shrink-0 mt-0.5`}
                    />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                {mod.highlights.map((h) => (
                  <Badge
                    key={h.label}
                    variant="outline"
                    className="border-white/10 text-zinc-400 gap-1.5"
                  >
                    <h.icon className="h-3 w-3" />
                    {h.label}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
