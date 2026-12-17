"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import CopyButton from "./CopyButton";
import { uuidV4 } from "@/lib/browser-capability";

export default function UuidTool() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    const id = setTimeout(() => setIds([uuidV4()]), 0);
    return () => clearTimeout(id);
  }, []);

  function generate() {
    setIds((prev) => [uuidV4(), ...prev].slice(0, 20));
  }

  return (
    <div className="flex flex-col gap-4">
      <button
        onClick={generate}
        className="flex w-fit items-center gap-2 rounded-md bg-accent px-4 py-2 font-mono text-xs font-medium text-background transition-transform hover:scale-[1.03]"
      >
        <RefreshCw size={14} />
        generate
      </button>

      <ul className="flex flex-col gap-2">
        {ids.map((id) => (
          <li
            key={id}
            className="flex items-center justify-between gap-3 rounded-md border border-border bg-background/40 px-3 py-2 font-mono text-sm text-accent-2"
          >
            {id}
            <CopyButton value={id} label="" />
          </li>
        ))}
      </ul>
    </div>
  );
}
