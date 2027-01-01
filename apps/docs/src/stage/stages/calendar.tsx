import { Calendar } from "@/components/ui/calendar";

import { offOn } from "../on-off";
import { TextSketch } from "../sketches";
import { defineStage, file, importOf, tag } from "../stage";

export const calendar = defineStage({
  options: [
    {
      id: "week",
      label: "Week starts on",
      side: "left",
      choices: ["Monday", "Sunday"],
      draw: (day) => <TextSketch>{day === "Monday" ? "M T W" : "S M T"}</TextSketch>,
    },
    {
      id: "monthSelect",
      label: "Month select",
      side: "right",
      choices: offOn,
      hint: "Lets people jump to a month and a year, for dates far away.",
      draw: (on) => <TextSketch>{on === "On" ? "Jan 27 ⌄" : "‹ Jan ›"}</TextSketch>,
    },
    {
      id: "limits",
      label: "Limits",
      side: "right",
      choices: ["None", "Until the 20th"],
      hint: "min, max and isDateDisabled say which days people can pick.",
      draw: (limit) => <TextSketch>{limit === "None" ? "1 - 31" : "1 - 20"}</TextSketch>,
    },
  ],
  render: ({ week, monthSelect, limits }) => (
    <Calendar
      aria-label="Day"
      defaultValue="2027-01-15"
      monthSelect={monthSelect === "On"}
      weekStartsOn={week === "Sunday" ? 0 : 1}
      max={limits === "None" ? undefined : "2027-01-20"}
    />
  ),
  code: ({ week, monthSelect, limits }) =>
    file(
      [importOf("Calendar")],
      tag("Calendar", [
        'aria-label="Day"',
        'defaultValue="2027-01-15"',
        limits !== "None" && 'max="2027-01-20"',
        monthSelect === "On" && "monthSelect",
        week === "Sunday" && "weekStartsOn={0}",
      ]),
    ),
  zoom: 1,
  keyboard: "Arrows move by day and week, Page Up and Page Down by month",
  colors: () => ["foreground", "background"],
  since: "0.8.0",
});
