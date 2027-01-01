import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function SidewaysExample() {
  return (
    <ScrollArea aria-label="This week" orientation="horizontal" className="w-full">
      <ul className="flex gap-4 p-2">
        {days.map((day) => (
          <li key={day}>
            <Card className="w-36">
              <CardContent>{day}</CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}
