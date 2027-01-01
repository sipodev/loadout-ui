import { DatePicker } from "@/components/ui/date-picker";

import { offOn } from "../on-off";
import { TextSketch } from "../sketches";
import { defineStage, file, importOf, tag } from "../stage";

export const datePicker = defineStage({
  options: [
    { id: "starts", label: "Starts with", side: "left", choices: ["Nothing", "A date"] },
    {
      id: "monthSelect",
      label: "Month select",
      side: "right",
      choices: offOn,
      hint: "Lets people jump to a year in the calendar, such as for a date of birth.",
      draw: (on) => <TextSketch>{on === "On" ? "Jan 27 ⌄" : "‹ Jan ›"}</TextSketch>,
    },
    { id: "disabled", label: "Disabled", side: "right", choices: offOn },
  ],
  render: ({ starts, monthSelect, disabled }, small) => (
    <DatePicker
      key={starts}
      aria-label="Start date"
      defaultValue={starts === "A date" ? "2027-01-31" : null}
      monthSelect={monthSelect === "On"}
      disabled={disabled === "On"}
      className={small ? "w-40" : "w-52 max-w-full"}
    />
  ),
  code: ({ starts, monthSelect, disabled }) =>
    file(
      [importOf("DatePicker", "Field")],
      tag(
        "Field",
        ['label="Start date"'],
        tag("DatePicker", [
          starts === "A date" && 'defaultValue="2027-01-31"',
          monthSelect === "On" && "monthSelect",
          disabled === "On" && "disabled",
        ]),
      ),
    ),
  zoom: 1.35,
  keyboard: "Type a date, or press Alt and the down arrow for the calendar",
  colors: () => ["foreground", "input-background"],
  since: "0.8.0",
});
