import { useEffect, useState } from "react";
import { IconButton, showToast, Tooltip } from "loadoutui";
import { Check, Copy } from "lucide-react";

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
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      showToast({
        type: "error",
        title: "The code wasn't copied",
        description: "Your browser blocked it. Select the code and copy it yourself.",
      });
    }
  }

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
