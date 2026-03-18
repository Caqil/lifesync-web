import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Separator } from "@/components/ui/separator";
import { Shield, Smartphone, Heart, Bell, Lock, Camera, CreditCard, Database, Baby, Download, Code, Mail } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — LifeSync Hub",
  description: "LifeSync Hub privacy policy. All data stored locally. Zero data collection.",
};

const sections = [
  {
    icon: Database,
    title: "1. Data Collection",
    content: "LifeSync Hub does not collect any personal data. The app operates entirely offline and stores all information locally on your device using Apple's SwiftData framework. We do not use any third-party analytics, tracking, or advertising SDKs.",
  },
  {
    icon: Smartphone,
    title: "2. Data Stored on Your Device",
    content: "The following data is created and stored exclusively on your device:",
    list: [
      "Habits — habit names, completion records, streaks, and reminders",
      "Finance — transactions, accounts, budgets, savings goals, and categories",
      "Focus — Pomodoro session history and timer settings",
      "Journal — text entries, mood records, photos, and voice memos",
      "Planner — tasks, subtasks, tags, and scheduling data",
      "Study — flashcard decks, review history, and study session logs",
    ],
    footer: "None of this data is transmitted to any server or third party.",
  },
  {
    icon: Database,
    title: "3. iCloud Sync",
    content: "If you enable iCloud sync, your data is stored in your personal iCloud account using Apple's CloudKit framework. This data is encrypted and managed by Apple. We do not have access to your iCloud data.",
  },
  {
    icon: Heart,
    title: "4. HealthKit",
    content: "LifeSync Hub can optionally read health data from Apple Health (steps, exercise minutes, sleep hours, meditation minutes, and calories burned) to automatically track health-related habits.",
    list: [
      "Only accessed with your explicit permission",
      "Stored locally on your device only",
      "Never shared with third parties",
      "Never used for advertising or marketing",
    ],
  },
  {
    icon: Bell,
    title: "5. Notifications",
    content: "LifeSync Hub may send local notifications for habit reminders, focus timer alerts, and study reminders. These are scheduled locally on your device and do not involve any server communication.",
  },
  {
    icon: Lock,
    title: "6. Face ID / Biometric Authentication",
    content: "The app offers optional Face ID or Touch ID lock. Biometric data is handled entirely by Apple's LocalAuthentication framework and never leaves your device. LifeSync Hub does not store or access your biometric data.",
  },
  {
    icon: Camera,
    title: "7. Photos, Camera & Microphone",
    content: "The Journal module allows you to attach photos and record voice memos. These are stored locally on your device and are never uploaded to any server.",
  },
  {
    icon: CreditCard,
    title: "8. In-App Purchases",
    content: "LifeSync Hub offers optional premium subscriptions through Apple's StoreKit. All payment processing is handled by Apple. We do not collect or store any payment information.",
  },
  {
    icon: Baby,
    title: "9. Children's Privacy",
    content: "LifeSync Hub does not knowingly collect information from children under 13. The app does not contain any age-restricted content.",
  },
  {
    icon: Download,
    title: "10. Data Backup & Export",
    content: "You can export your data as JSON backup or CSV files. These exports are saved locally to your device or shared via the iOS share sheet. We do not receive copies of your exported data.",
  },
  {
    icon: Code,
    title: "11. Third-Party Services",
    content: "LifeSync Hub uses zero third-party SDKs, analytics tools, or advertising frameworks. The app is built entirely with Apple's native frameworks.",
  },
  {
    icon: Mail,
    title: "12. Contact",
    content: "If you have any questions about this privacy policy, please contact us at billionjayagroup@gmail.com.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="relative">
      <Navbar />

      <section className="pt-32 pb-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="h-4 w-4" />
              Privacy First
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              Privacy Policy
            </h1>
            <p className="text-zinc-400 text-lg">
              LifeSync Hub — Personal Life Manager for iOS
            </p>
            <p className="text-zinc-600 text-sm mt-3">
              Last updated: March 18, 2026
            </p>
          </div>

          {/* Key promise */}
          <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6 mb-12">
            <p className="text-blue-300 font-medium text-center leading-relaxed">
              LifeSync Hub is designed with privacy at its core. All your data is
              stored locally on your device. We do not collect, transmit, or sell
              any personal information.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5">
                    <section.icon className="h-4 w-4 text-violet-400" />
                  </div>
                  <h2 className="text-lg font-bold">{section.title}</h2>
                </div>
                <p className="text-zinc-400 text-[15px] leading-relaxed ml-12">
                  {section.content}
                </p>
                {section.list && (
                  <ul className="mt-3 ml-12 space-y-2">
                    {section.list.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-zinc-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {section.footer && (
                  <p className="text-zinc-400 text-[15px] leading-relaxed ml-12 mt-3 font-medium">
                    {section.footer}
                  </p>
                )}
              </div>
            ))}
          </div>

          <Separator className="bg-white/5 my-12" />

          <div className="text-center text-sm text-zinc-600">
            <p>&copy; 2026 PT Billion Jaya Group. All rights reserved.</p>
            <p className="mt-1">LifeSync Hub is a product of PT Billion Jaya Group.</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
