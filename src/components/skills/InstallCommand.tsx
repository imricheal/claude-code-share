"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface InstallCommandProps {
  command: string;
}

export function InstallCommand({ command }: InstallCommandProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <pre
        className="p-4 rounded-xl font-mono text-sm overflow-x-auto"
        style={{
          background: "#0a0a0a",
          border: "1px solid #333",
          color: "#00fff2"
        }}
      >
        <code>{command}</code>
      </pre>
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ background: "#1a1a1a", border: "1px solid #333" }}
      >
        {copied ? (
          <Check className="w-4 h-4 text-green-400" />
        ) : (
          <Copy className="w-4 h-4 text-gray-400" />
        )}
      </button>
    </div>
  );
}
