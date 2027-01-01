import { Calendar } from "@/components/ui/calendar";

/** Saturday and Sunday. The time keeps the day the same in every time zone. */
const isWeekend = (date: string) => [0, 6].includes(new Date(`${date}T00:00`).getDay());

export default function LimitsExample() {
  return (
    <Calendar
      aria-label="Delivery day"
      min="2027-03-08"
      max="2027-04-16"
      isDateDisabled={isWeekend}
      defaultMonth="2027-03-01"
    />
  );
}
