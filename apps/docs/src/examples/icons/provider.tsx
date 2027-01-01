import { Checkbox } from "@/components/ui/checkbox";
import { IconProvider } from "@/components/ui/icon";
import { Select } from "@/components/ui/select";
import { Check, ChevronDown, CircleAlert, Minus, X } from "lucide-react";

const icons = {
  check: Check,
  minus: Minus,
  close: X,
  alert: CircleAlert,
  chevronDown: ChevronDown,
};

const views = [
  { value: "list", label: "List" },
  { value: "board", label: "Board" },
];

export default function ProviderExample() {
  return (
    <IconProvider icons={icons}>
      <Checkbox defaultChecked>Show finished tasks</Checkbox>
      <Select aria-label="View" items={views} defaultValue="list" className="w-40" />
    </IconProvider>
  );
}
