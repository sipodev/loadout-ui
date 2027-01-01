import { Badge } from "@/components/ui/badge";

export default function VariantsExample() {
  return (
    <div className="flex flex-wrap gap-3">
      <Badge>On track</Badge>
      <Badge variant="primary">Done</Badge>
      <Badge variant="outline">Draft</Badge>
      <Badge variant="destructive">At risk</Badge>
    </div>
  );
}
