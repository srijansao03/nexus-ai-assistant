"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Brain, Construction } from "lucide-react";

export default function MemoryPage() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-light mb-6 flex items-center gap-3">
        <Brain className="w-6 h-6 text-violet-400" /> Memory
      </h1>
      <Card>
        <CardContent className="py-16 text-center">
          <Construction className="w-10 h-10 text-white/20 mx-auto mb-4" />
          <h2 className="text-lg text-white/50 mb-2">Coming in Phase 5</h2>
          <p className="text-white/25 text-sm">
            Persistent AI memory with vector search and knowledge management.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
