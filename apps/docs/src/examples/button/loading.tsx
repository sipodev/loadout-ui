import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function Loading() {
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!saving) return;
    const timer = setTimeout(() => setSaving(false), 3000);
    return () => clearTimeout(timer);
  }, [saving]);

  return (
    <Button loading={saving} onClick={() => setSaving(true)}>
      {saving ? "Saving" : "Save changes"}
    </Button>
  );
}
