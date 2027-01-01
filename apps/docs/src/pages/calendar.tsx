import { Example } from "../components/example";
import { Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/calendar/basic";
import basicSource from "../examples/calendar/basic?raw";
import LimitsExample from "../examples/calendar/limits";
import limitsSource from "../examples/calendar/limits?raw";
import LanguageExample from "../examples/calendar/language";
import languageSource from "../examples/calendar/language?raw";

const props: PropDoc[] = [
  { name: "value", type: "string | null", description: "The picked date, when you control it." },
  { name: "defaultValue", type: "string | null", description: "The date picked at the start." },
  {
    name: "onValueChange",
    type: "(value: string) => void",
    description: "Called with the date someone picked.",
  },
  { name: "min", type: "string", description: "The first date people can pick." },
  { name: "max", type: "string", description: "The last date people can pick." },
  {
    name: "isDateDisabled",
    type: "(date: string) => boolean",
    description: "Returns true for a date people can't pick.",
  },
  {
    name: "defaultMonth",
    type: "string",
    description: "The month that shows first, as any date in it.",
    default: "The value, or today",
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
    description: 'The language of the months and days, such as "de".',
    default: "The page's lang",
  },
  {
    name: "labels",
    type: "object",
    description: "previousMonth, nextMonth, today, month and year in another language.",
  },
];

export function CalendarPage() {
  return (
    <Page title="Calendar" stage="calendar" intro={"A month of days to pick one from."}>
      <Example
        title="Basic"
        description={'A date is text, such as "2027-01-31", so it never shifts with the time zone.'}
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="Limits"
        description={"Use min, max and isDateDisabled for the days people can pick."}
        component={LimitsExample}
        source={limitsSource}
      />
      <Example
        title="Another language"
        description={
          "Months and days follow the page's lang, or the locale you give. Translate the rest with labels."
        }
        component={LanguageExample}
        source={languageSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
        <Text>
          {
            "The calendar is built on React DayPicker, which the add command installs. For a date in a form, use a Date picker. In Next.js with Cache Components, put <Suspense> around a Calendar, because it reads the current date."
          }
        </Text>
      </Section>
    </Page>
  );
}
