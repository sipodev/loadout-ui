import { Example } from "../components/example";
import { Page, Section } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/date-picker/basic";
import basicSource from "../examples/date-picker/basic?raw";
import FormExample from "../examples/date-picker/form";
import formSource from "../examples/date-picker/form?raw";
import BirthdayExample from "../examples/date-picker/birthday";
import birthdaySource from "../examples/date-picker/birthday?raw";

const props: PropDoc[] = [
  {
    name: "value",
    type: "string | null",
    description: 'The date, such as "2027-01-31", when you control it.',
  },
  { name: "defaultValue", type: "string | null", description: "The date at the start." },
  {
    name: "onValueChange",
    type: "(value: string | null) => void",
    description: "Called when a date is picked or typed, and with null when the box is emptied.",
  },
  { name: "min, max", type: "string", description: "The first and the last date people can pick." },
  {
    name: "isDateDisabled",
    type: "(date: string) => boolean",
    description: "Returns true for a date people can't pick.",
  },
  {
    name: "monthSelect",
    type: "boolean",
    description: "Lets people jump to a month and a year.",
    default: "false",
  },
  {
    name: "weekStartsOn",
    type: "0 | 1 | 2 | 3 | 4 | 5 | 6",
    description: "The first day of the week. 0 is Sunday.",
    default: "1",
  },
  {
    name: "locale",
    type: "string",
    description:
      "The language of the date and the calendar. It also decides if 1/2/2027 is in January or February.",
    default: "The page's lang",
  },
  {
    name: "required",
    type: "boolean",
    description: "Stops a Form from being sent without it.",
    default: "false",
  },
  {
    name: "disabled",
    type: "boolean",
    description: "Stops it from being changed.",
    default: "false",
  },
  { name: "name", type: "string", description: "The name it's submitted under in a form." },
  {
    name: "labels",
    type: "object",
    description: "Its button, its messages and the calendar in another language.",
  },
];

export function DatePickerPage() {
  return (
    <Page
      title="Date picker"
      stage="date-picker"
      intro={"A date people can type, or pick from a calendar."}
    >
      <Example
        title="Basic"
        description={
          "It reads what people type, and then writes the month as a word so a date is clear in every country."
        }
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="In a form"
        description={
          'The form gets the date as text, such as "2027-01-31". These compare in the right order.'
        }
        component={FormExample}
        source={formSource}
      />
      <Example
        title="Far away dates"
        description={"Set monthSelect so people can jump to a year, such as for a date of birth."}
        component={BirthdayExample}
        source={birthdaySource}
      />
      <Section title="Props">
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
