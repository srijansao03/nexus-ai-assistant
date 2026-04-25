"use client";

import React from "react";
import { useUIStore } from "@/stores/ui-store";
import { Button } from "@/components/ui/button";
import { Search, Command, Mic, MicOff, Bell } from "lucide-react";

export function TopBar() {
  const { setCommandPaletteOpen } = useUIStore();
  const [voiceActive, setVoiceActive] = React.useState(false);

  return (
    <header className="h-12 flex items-center justify-between px-4 border-b border-white/[0.06] bg-[#0c0c14]/50 backdrop-blur-xl">
      {/* Search / Command Palette trigger */}
      <button
        onClick={() => setCommandPaletteOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/30 text-sm hover:bg-white/[0.06] hover:text-white/50 transition-all cursor-pointer max-w-xs w-64"
      >
        <Search className="w-3.5 h-3.5" />
        <span className="flex-1 text-left">Search or command...</span>
        <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white/[0.06] text-[10px] font-mono text-white/25">
          <Command className="w-2.5 h-2.5" />K
        </kbd>
      </button>

      {/* Right actions */}
      <div className="flex items-center gap-1">
        {/* Voice toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setVoiceActive(!voiceActive)}
          className={voiceActive ? "text-indigo-400 bg-indigo-500/10" : "text-white/40"}
        >
          {voiceActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
        </Button>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="text-white/40 relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
        </Button>

        {/* Status indicator */}
        <div className="ml-2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] text-emerald-300/80 font-medium">Online</span>
        </div>
      </div>
    </header>
  );
}
