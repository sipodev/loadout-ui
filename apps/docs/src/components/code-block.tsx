import { IconButton } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { Check, Copy } from "lucide-react";

import { useCopy } from "./use-copy";

export function CodeBlock({ code, label }: { code: string; label: string }) {
  const text = code.trim();
  return (
    <div className="flex border-theme rounded-theme border-border bg-surface text-surface-foreground">
      {/* Focusable so keyboard users can scroll long lines. */}
      <section
        tabIndex={0}
        aria-label={label}
        className="focus-ring min-w-0 grow overflow-x-auto p-4"
      >
        <pre className="font-mono text-sm leading-relaxed">
          <code>{text}</code>
        </pre>
      </section>
      {/* Beside the code instead of over it, so it never covers a long line. */}
      <CopyButton text={text} label={label} />
    </div>
  );
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const { copied, copy } = useCopy(text);

  return (
    <div className="shrink-0 p-2">
      <Tooltip content="Copy">
        <IconButton variant="ghost" size="sm" aria-label={`Copy ${label}`} onClick={copy}>
          {copied ? <Check /> : <Copy />}
        </IconButton>
      </Tooltip>
      <output className="sr-only">{copied && "Copied"}</output>
    </div>
  );
}
