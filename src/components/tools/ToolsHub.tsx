"use client";

import { useState } from "react";
import {
  Binary,
  Braces,
  Clock,
  Fingerprint,
  Hash,
  KeyRound,
  Regex,
  Timer,
  type LucideIcon,
} from "lucide-react";
import JsonTool from "./JsonTool";
import TimestampTool from "./TimestampTool";
import Base64Tool from "./Base64Tool";
import HashTool from "./HashTool";
import UuidTool from "./UuidTool";
import JwtTool from "./JwtTool";
import RegexTool from "./RegexTool";
import PomodoroTool from "./PomodoroTool";

type ToolDef = {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
  Component: () => React.JSX.Element;
};

const TOOLS: ToolDef[] = [
  { id: "json", label: "JSON", description: "Format & validate JSON", icon: Braces, Component: JsonTool },
  { id: "timestamp", label: "Timestamp", description: "Convert unix timestamps", icon: Clock, Component: TimestampTool },
  { id: "base64", label: "Base64 / URL", description: "Encode & decode text", icon: Binary, Component: Base64Tool },
  { id: "hash", label: "Hash", description: "SHA checksum generator", icon: Hash, Component: HashTool },
  { id: "uuid", label: "UUID", description: "Generate UUIDs", icon: Fingerprint, Component: UuidTool },
  { id: "jwt", label: "JWT", description: "Decode a JWT's header & payload", icon: KeyRound, Component: JwtTool },
  { id: "regex", label: "Regex", description: "Test regular expressions live", icon: Regex, Component: RegexTool },
  { id: "pomodoro", label: "Pomodoro", description: "Focus timer", icon: Timer, Component: PomodoroTool },
];

export default function ToolsHub() {
  const [activeId, setActiveId] = useState(TOOLS[0].id);
  const active = TOOLS.find((t) => t.id === activeId) ?? TOOLS[0];
  const Active = active.Component;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {TOOLS.map((tool) => {
          const Icon = tool.icon;
          const isActive = tool.id === activeId;
          return (
            <button
              key={tool.id}
              onClick={() => setActiveId(tool.id)}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs transition-colors ${
                isActive
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border text-muted hover:border-accent/50 hover:text-foreground"
              }`}
            >
              <Icon size={13} />
              {isActive ? `[ ${tool.label} ]` : tool.label}
            </button>
          );
        })}
      </div>

      <div className="card-surface mt-6 rounded-xl p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-wide text-muted">
          {active.description}
        </p>
        <div className="mt-5">
          <Active />
        </div>
      </div>
    </div>
  );
}
