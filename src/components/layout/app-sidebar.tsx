"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import { useUIStore } from "@/stores/ui-store";
import { useChatStore } from "@/stores/chat-store";
import { Button } from "@/components/ui/button";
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
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Chat", href: "/chat", icon: MessageSquare },
  { label: "Browser", href: "/browser", icon: Globe },
  { label: "Tasks", href: "/tasks", icon: CalendarCheck },
  { label: "Files", href: "/files", icon: FolderOpen },
  { label: "Memory", href: "/memory", icon: Brain },
  { label: "Automations", href: "/automations", icon: Zap },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebarCollapse } = useUIStore();
  const { conversations, activeConversationId, setActiveConversation, createConversation, deleteConversation } = useChatStore();

  const isChat = pathname === "/chat";

  return (
    <aside
      className={cn(
        "fixed left-0 top-8 bottom-0 z-40 flex flex-col border-r border-white/[0.06] bg-[#0c0c14]/80 backdrop-blur-2xl transition-all duration-300",
        sidebarCollapsed ? "w-[68px]" : "w-[260px]"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-14 border-b border-white/[0.06] shrink-0">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <span className="text-white font-bold text-sm">N</span>
        </div>
        {!sidebarCollapsed && (
          <span className="font-semibold text-white/90 tracking-wide text-sm">NEXUS</span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                isActive
                  ? "bg-indigo-500/15 text-indigo-300 shadow-inner"
                  : "text-white/50 hover:text-white/80 hover:bg-white/[0.04]"
              )}
            >
              <Icon
                className={cn(
                  "w-[18px] h-[18px] shrink-0 transition-colors",
                  isActive ? "text-indigo-400" : "text-white/40 group-hover:text-white/60"
                )}
              />
              {!sidebarCollapsed && <span>{item.label}</span>}
              {isActive && !sidebarCollapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              )}
            </Link>
          );
        })}

        {/* Chat history (only when on chat page and sidebar is expanded) */}
        {isChat && !sidebarCollapsed && conversations.length > 0 && (
          <div className="mt-4 pt-4 border-t border-white/[0.06]">
            <div className="flex items-center justify-between px-3 mb-2">
              <span className="text-[11px] uppercase tracking-wider text-white/30 font-semibold">Recent Chats</span>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => createConversation()}
                className="text-white/30 hover:text-white/60"
              >
                <Plus className="w-3.5 h-3.5" />
              </Button>
            </div>
            <div className="space-y-0.5 max-h-48 overflow-y-auto">
              {conversations.slice(0, 10).map((conv) => (
                <div
                  key={conv.id}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-lg text-xs cursor-pointer group transition-all",
                    conv.id === activeConversationId
                      ? "bg-white/[0.06] text-white/80"
                      : "text-white/40 hover:text-white/60 hover:bg-white/[0.03]"
                  )}
                  onClick={() => setActiveConversation(conv.id)}
                >
                  <MessageSquare className="w-3 h-3 shrink-0" />
                  <span className="truncate flex-1">{conv.title}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteConversation(conv.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-white/30 hover:text-red-400 transition-opacity"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Collapse toggle */}
      <div className="p-3 border-t border-white/[0.06] shrink-0">
        <Button
          variant="ghost"
          size={sidebarCollapsed ? "icon" : "md"}
          onClick={toggleSidebarCollapse}
          className={cn("w-full", sidebarCollapsed && "justify-center")}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span>Collapse</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}
