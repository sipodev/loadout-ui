import { Badge } from "@/components/ui/badge";
import { Check, Clock } from "lucide-react";

export default function IconExample() {
  return (
    <div className="flex flex-wrap gap-3">
      <Badge variant="primary">
        <Check aria-hidden="true" />
        Paid
      </Badge>
      <Badge variant="outline">
        <Clock aria-hidden="true" />
        Waiting
      </Badge>
    </div>
  );
}
