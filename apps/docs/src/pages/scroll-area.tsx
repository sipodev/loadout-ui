import { Example } from "../components/example";
import { Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/scroll-area/basic";
import basicSource from "../examples/scroll-area/basic?raw";
import SidewaysExample from "../examples/scroll-area/sideways";
import sidewaysSource from "../examples/scroll-area/sideways?raw";

const props: PropDoc[] = [
  {
    name: "orientation",
    type: '"vertical" | "horizontal" | "both"',
    description: "The directions it scrolls in.",
    default: '"vertical"',
  },
  {
    name: "scrollbars",
    type: '"always" | "hover"',
    description: "When the scrollbars show: always, or on hover and while scrolling.",
    default: '"always"',
  },
  {
    name: "aria-label",
    type: "string",
    description: "Names it for screen readers and keyboards, which can stop on it.",
  },
  {
    name: "className",
    type: "string",
    description: "Extra Tailwind classes. Give it a height or a width here.",
  },
];

export function ScrollAreaPage() {
  return (
    <Page
      title="Scroll area"
      stage="scroll-area"
      intro={"Scrolls what doesn't fit, with a scrollbar in the theme's style."}
    >
      <Example
        title="Basic"
        description={
          "Give it a height. The scrollbar only shows when there is something to scroll."
        }
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="Sideways"
        description={"Set orientation to horizontal for a row that is wider than the page."}
        component={SidewaysExample}
        source={sidewaysSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
        <Text>
          {
            "For a part of your own that already scrolls, the class scrollbar-theme gives the browser's scrollbar the theme's colours."
          }
        </Text>
      </Section>
    </Page>
  );
}
