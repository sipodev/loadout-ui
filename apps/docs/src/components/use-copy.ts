import { useEffect, useState } from "react";
import { showToast } from "@/components/ui/toast";

/** Copies text, and says so for two seconds. */
export function useCopy(text: string) {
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

  return { copied, copy };
}
