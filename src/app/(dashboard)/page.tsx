"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Cpu,
  MemoryStick,
  HardDrive,
  MessageSquare,
  Zap,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 6) return "Good night";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  if (hour < 21) return "Good evening";
  return "Good night";
}

function StatusOrb() {
  return (
    <div className="relative w-32 h-32 mx-auto mb-6">
      <div className="absolute inset-0 bg-indigo-500 rounded-full blur-3xl opacity-20 animate-pulse" />
      <div
        className="absolute inset-4 bg-indigo-400 rounded-full blur-xl opacity-25 animate-ping"
        style={{ animationDuration: "3s" }}
      />
      <div className="absolute inset-6 bg-gradient-to-tr from-indigo-600 via-blue-500 to-violet-500 rounded-full shadow-[0_0_60px_rgba(99,102,241,0.4)]" />
      <div className="absolute inset-6 rounded-full bg-gradient-to-b from-white/20 to-transparent" />
    </div>
  );
}

const QUICK_ACTIONS = [
  { label: "Start a Chat", href: "/chat", icon: MessageSquare, colorClass: "bg-indigo-500/10 text-indigo-400" },
  { label: "Run Automation", href: "/automations", icon: Zap, colorClass: "bg-amber-500/10 text-amber-400" },
  { label: "View Tasks", href: "/tasks", icon: Clock, colorClass: "bg-emerald-500/10 text-emerald-400" },
];

export default function DashboardPage() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      {/* Hero */}
      <div className="text-center pt-6 pb-2">
        <StatusOrb />
        <h1 className="text-3xl font-light tracking-tight mb-1">{getGreeting()}, sir.</h1>
        <p className="text-white/40 text-sm">
          {time.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          {" • "}
          {time.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <Link key={action.href} href={action.href}>
              <Card className="group hover:border-indigo-500/20 hover:bg-white/[0.05] transition-all duration-300 cursor-pointer">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.colorClass}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors flex-1">
                    {action.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-white/15 group-hover:text-white/40 group-hover:translate-x-1 transition-all" />
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* System Stats */}
      <div>
        <h2 className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-3 flex items-center gap-2">
          <Sparkles className="w-3 h-3" /> System Status
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2 text-sm"><Cpu className="w-4 h-4 text-indigo-400" /> Processor</CardTitle></CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold text-white/90">{typeof navigator !== "undefined" ? navigator.hardwareConcurrency || "—" : "—"} Cores</div>
              <div className="mt-2 h-1.5 rounded-full bg-white/5 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 animate-pulse" style={{ width: "35%" }} />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2 text-sm"><MemoryStick className="w-4 h-4 text-emerald-400" /> Memory</CardTitle></CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold text-white/90">{typeof navigator !== "undefined" && "deviceMemory" in navigator ? `${(navigator as any).deviceMemory} GB` : "— GB"}</div>
              <div className="mt-2 h-1.5 rounded-full bg-white/5 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 animate-pulse" style={{ width: "58%" }} />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2 text-sm"><HardDrive className="w-4 h-4 text-amber-400" /> AI Engine</CardTitle></CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold text-white/90">Claude</div>
              <div className="mt-2 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-400/80">Connected</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Activity */}
      <div>
        <h2 className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-3">Recent Activity</h2>
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-white/20 text-sm">No activity yet. Start a chat or create a task to get going!</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
