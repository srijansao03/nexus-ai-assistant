"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Settings, Construction } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-light mb-6 flex items-center gap-3">
        <Settings className="w-6 h-6 text-white/60" /> Settings
      </h1>
      <Card>
        <CardContent className="py-16 text-center">
          <Construction className="w-10 h-10 text-white/20 mx-auto mb-4" />
          <h2 className="text-lg text-white/50 mb-2">Coming Soon</h2>
          <p className="text-white/25 text-sm">
            API keys, preferences, model selection, and more.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
