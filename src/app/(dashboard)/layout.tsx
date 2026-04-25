"use client";

import React from "react";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { TopBar } from "@/components/layout/top-bar";
import { CommandPalette } from "@/components/layout/command-palette";
import { useUIStore } from "@/stores/ui-store";
import { cn } from "@/lib/utils/cn";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { sidebarCollapsed } = useUIStore();

  return (
    <>
      <AppSidebar />
      <CommandPalette />

      <div
        className={cn(
          "transition-all duration-300 min-h-[calc(100vh-2rem)]",
          sidebarCollapsed ? "ml-[68px]" : "ml-[260px]"
        )}
      >
        <TopBar />
        <div className="h-[calc(100vh-2rem-3rem)] overflow-y-auto">
          {children}
        </div>
      </div>
    </>
  );
}
