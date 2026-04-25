"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Zap, Construction } from "lucide-react";

export default function AutomationsPage() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-light mb-6 flex items-center gap-3">
        <Zap className="w-6 h-6 text-yellow-400" /> Automations
      </h1>
      <Card>
        <CardContent className="py-16 text-center">
          <Construction className="w-10 h-10 text-white/20 mx-auto mb-4" />
          <h2 className="text-lg text-white/50 mb-2">Coming in Phase 4</h2>
          <p className="text-white/25 text-sm">
            Visual workflow builder for automating repetitive tasks.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
