"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useUIStore } from "@/stores/ui-store";
import {
  LayoutDashboard,
  MessageSquare,
  Globe,
  CalendarCheck,
  FolderOpen,
  Brain,
  Zap,
  Settings,
  BarChart3,
  Search,
} from "lucide-react";

const COMMANDS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, keywords: ["home", "main"] },
  { label: "Chat with NEXUS", href: "/chat", icon: MessageSquare, keywords: ["ai", "ask", "talk"] },
  { label: "Browser", href: "/browser", icon: Globe, keywords: ["web", "browse", "internet"] },
  { label: "Tasks", href: "/tasks", icon: CalendarCheck, keywords: ["todo", "schedule", "calendar"] },
  { label: "Files", href: "/files", icon: FolderOpen, keywords: ["documents", "folder"] },
  { label: "Memory", href: "/memory", icon: Brain, keywords: ["knowledge", "remember"] },
  { label: "Automations", href: "/automations", icon: Zap, keywords: ["workflow", "automate"] },
  { label: "Analytics", href: "/analytics", icon: BarChart3, keywords: ["stats", "usage"] },
  { label: "Settings", href: "/settings", icon: Settings, keywords: ["config", "preferences"] },
];

export function CommandPalette() {
  const router = useRouter();
  const { commandPaletteOpen, setCommandPaletteOpen } = useUIStore();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = COMMANDS.filter((cmd) => {
    const q = query.toLowerCase();
    return (
      cmd.label.toLowerCase().includes(q) ||
      cmd.keywords.some((k) => k.includes(q))
    );
  });

  // Keyboard shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
      if (e.key === "Escape") {
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  // Focus input when opened
  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [commandPaletteOpen]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      router.push(filtered[selectedIndex].href);
      setCommandPaletteOpen(false);
    }
  };

  if (!commandPaletteOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm animate-in fade-in duration-150"
        onClick={() => setCommandPaletteOpen(false)}
      />

      {/* Palette */}
      <div className="fixed top-[20%] left-1/2 -translate-x-1/2 z-[101] w-full max-w-lg animate-in slide-in-from-top-4 fade-in duration-200">
        <div className="bg-[#14141f] border border-white/[0.1] rounded-2xl shadow-2xl shadow-black/50 overflow-hidden">
          {/* Input */}
          <div className="flex items-center gap-3 px-4 border-b border-white/[0.06]">
            <Search className="w-4 h-4 text-white/30 shrink-0" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Type a command or search..."
              className="w-full py-4 bg-transparent text-white text-sm placeholder:text-white/30 focus:outline-none"
            />
          </div>

          {/* Results */}
          <div className="max-h-[300px] overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <div className="text-center py-8 text-white/30 text-sm">No results found</div>
            ) : (
              filtered.map((cmd, i) => {
                const Icon = cmd.icon;
                return (
                  <button
                    key={cmd.href}
                    className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm transition-all cursor-pointer ${
                      i === selectedIndex
                        ? "bg-indigo-500/15 text-indigo-300"
                        : "text-white/60 hover:bg-white/[0.04] hover:text-white/80"
                    }`}
                    onClick={() => {
                      router.push(cmd.href);
                      setCommandPaletteOpen(false);
                    }}
                    onMouseEnter={() => setSelectedIndex(i)}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{cmd.label}</span>
                    {i === selectedIndex && (
                      <kbd className="ml-auto text-[10px] text-white/20 font-mono">↵</kbd>
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/[0.06] text-[10px] text-white/20">
            <span>Navigate with ↑↓ • Select with ↵</span>
            <span>ESC to close</span>
          </div>
        </div>
      </div>
    </>
  );
}
