"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Globe, Construction } from "lucide-react";

export default function BrowserPage() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-light mb-6 flex items-center gap-3">
        <Globe className="w-6 h-6 text-indigo-400" /> Browser
      </h1>
      <Card>
        <CardContent className="py-16 text-center">
          <Construction className="w-10 h-10 text-white/20 mx-auto mb-4" />
          <h2 className="text-lg text-white/50 mb-2">Coming in Phase 4</h2>
          <p className="text-white/25 text-sm">
            Built-in browser with AI-powered navigation and web automation.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
