"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles, Crown } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Get started with basic features",
    features: [
      "5 active habits",
      "3 journal entries/week",
      "2 study decks",
      "Basic finance tracking",
      "Pomodoro timer",
      "Task planner",
    ],
    cta: "Download Free",
    highlighted: false,
  },
  {
    name: "Weekly",
    price: "$1.99",
    period: "per week",
    description: "7-day free trial included",
    trial: "7-day free trial",
    features: [
      "Everything in Free",
      "Unlimited habits & journals",
      "Unlimited study decks",
      "HealthKit auto-sync",
      "Face ID lock",
      "Siri shortcuts",
      "Data export & backup",
      "All future updates",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    name: "Monthly",
    price: "$4.99",
    period: "per month",
    description: "Most popular plan",
    badge: "Popular",
    features: [
      "Everything in Free",
      "Unlimited habits & journals",
      "Unlimited study decks",
      "HealthKit auto-sync",
      "Face ID lock",
      "Siri shortcuts",
      "Data export & backup",
      "All future updates",
    ],
    cta: "Subscribe Monthly",
    highlighted: true,
  },
  {
    name: "Yearly",
    price: "$29.99",
    period: "per year",
    description: "Best value — save 50%",
    badge: "Best Value",
    features: [
      "Everything in Free",
      "Unlimited habits & journals",
      "Unlimited study decks",
      "HealthKit auto-sync",
      "Face ID lock",
      "Siri shortcuts",
      "Data export & backup",
      "All future updates",
    ],
    cta: "Subscribe Yearly",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-32 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/8 rounded-full blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-violet-400 font-semibold text-sm tracking-wider uppercase mb-3">
            Pricing
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Start free. Upgrade when you need more. Cancel anytime.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`relative rounded-3xl p-6 flex flex-col ${
                plan.highlighted
                  ? "border-2 border-violet-500/50 bg-violet-500/5"
                  : "border border-white/5 bg-white/[0.02]"
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              {plan.badge && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-violet-600 text-white border-0 px-3">
                  <Crown className="h-3 w-3 mr-1" />
                  {plan.badge}
                </Badge>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-bold mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  <span className="text-sm text-zinc-500">/{plan.period}</span>
                </div>
                <p className="text-sm text-zinc-500 mt-2">
                  {plan.description}
                </p>
                {plan.trial && (
                  <Badge
                    variant="outline"
                    className="mt-2 border-green-500/30 text-green-400 text-xs"
                  >
                    <Sparkles className="h-3 w-3 mr-1" />
                    {plan.trial}
                  </Badge>
                )}
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-zinc-400"
                  >
                    <Check className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="https://apps.apple.com/app/lifesync-hub/id6760733339"
                target="_blank"
              >
                <Button
                  className={`w-full rounded-xl h-11 font-semibold ${
                    plan.highlighted
                      ? "bg-violet-600 hover:bg-violet-700 text-white"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                  }`}
                >
                  {plan.cta}
                </Button>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Lifetime option */}
        <motion.div
          className="mt-8 rounded-3xl border border-amber-500/20 bg-amber-500/5 p-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Crown className="h-5 w-5 text-amber-400" />
            <h3 className="text-lg font-bold">Lifetime Access</h3>
          </div>
          <p className="text-zinc-400 text-sm mb-4">
            One-time purchase. All premium features forever. No recurring
            charges.
          </p>
          <a
            href="https://apps.apple.com/app/lifesync-hub/id6760733339"
            target="_blank"
          >
            <Button className="bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:opacity-90 font-semibold px-8 rounded-xl">
              Get Lifetime — $49.99
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
