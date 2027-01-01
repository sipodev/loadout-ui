import { Item } from "@/components/ui/item";
import { Switch } from "@/components/ui/switch";
import { Bell } from "lucide-react";

export default function SettingExample() {
  return (
    <Item
      variant="outline"
      className="w-full max-w-md"
      media={<Bell />}
      title="Reminders"
      description="One email on the morning of the deadline"
      action={<Switch aria-label="Reminders" defaultChecked />}
    />
  );
}
