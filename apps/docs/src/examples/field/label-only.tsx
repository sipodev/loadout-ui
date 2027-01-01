import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LabelOnlyExample() {
  return (
    <div className="flex items-center gap-3">
      <Label htmlFor="zoom">Zoom</Label>
      <Input id="zoom" defaultValue="100%" className="w-24" />
    </div>
  );
}
