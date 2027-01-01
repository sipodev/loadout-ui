import { Calendar } from "@/components/ui/calendar";

export default function LanguageExample() {
  return (
    <Calendar
      locale="es"
      monthSelect
      defaultValue="2027-05-20"
      labels={{
        previousMonth: "Mes anterior",
        nextMonth: "Mes siguiente",
        today: "Hoy",
        month: "Mes",
        year: "Año",
      }}
    />
  );
}
