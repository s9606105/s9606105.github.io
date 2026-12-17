"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-mono text-sm font-medium text-background transition-transform hover:scale-[1.03]"
    >
      <Printer size={16} />
      save as PDF
    </button>
  );
}
