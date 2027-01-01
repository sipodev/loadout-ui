import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";

export default function BasicExample() {
  const [date, setDate] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-3">
      <Calendar aria-label="Day of the visit" value={date} onValueChange={setDate} />
      <p>{date ? `You picked ${date}.` : "Pick a day."}</p>
    </div>
  );
}
