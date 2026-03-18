"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is LifeSync Hub really free?",
    a: "Yes! The free tier includes 5 habits, 3 journal entries per week, 2 study decks, full finance tracking, Pomodoro timer, and task planner. Upgrade to Premium for unlimited access.",
  },
  {
    q: "Does it work offline?",
    a: "Absolutely. LifeSync Hub is designed local-first. All your data is stored on your device using Apple's SwiftData framework. No internet connection is needed to use any feature.",
  },
  {
    q: "What data do you collect?",
    a: "None. Zero. We don't use any analytics, tracking, or advertising SDKs. Your data stays on your device. We literally cannot see your data even if we wanted to.",
  },
  {
    q: "How does the 7-day free trial work?",
    a: "When you choose the Weekly plan, you get a 7-day free trial. You won't be charged until the trial ends, and you can cancel anytime through your Apple ID settings.",
  },
  {
    q: "Can I sync across multiple devices?",
    a: "Yes, with iCloud sync enabled, your data syncs across all your Apple devices signed in with the same Apple ID. This is an optional premium feature.",
  },
  {
    q: "How does HealthKit integration work?",
    a: "LifeSync Hub can read health data from Apple Health (steps, exercise, sleep, meditation, calories) to automatically track health-related habits. Your explicit permission is required, and data is never shared.",
  },
  {
    q: "Can I export my data?",
    a: "Yes! Premium users can export data as JSON backup (for full restore) or CSV files (for analysis in Excel/Sheets). Exports are saved locally — we never receive copies.",
  },
  {
    q: "What's the Lifetime plan?",
    a: "A one-time purchase that gives you all premium features forever. No recurring charges, no expiration. It's the best deal if you're committed to using LifeSync Hub long-term.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-32 relative">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-violet-400 font-semibold text-sm tracking-wider uppercase mb-3">
            FAQ
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Questions & Answers
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border border-white/5 rounded-2xl px-6 bg-white/[0.02] data-[state=open]:bg-white/[0.04]"
              >
                <AccordionTrigger className="text-left font-semibold text-[15px] hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-zinc-400 text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
