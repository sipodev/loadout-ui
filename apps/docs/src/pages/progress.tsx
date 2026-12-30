import { Example } from "../components/example";
import { Page, Section } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/progress/basic";
import basicSource from "../examples/progress/basic?raw";
import SegmentsExample from "../examples/progress/segments";
import segmentsSource from "../examples/progress/segments?raw";
import UnknownExample from "../examples/progress/unknown";
import unknownSource from "../examples/progress/unknown?raw";

const props: PropDoc[] = [
  {
    name: "value",
    type: "number | null",
    description: "How far along it is. Use null when that isn't known.",
  },
  { name: "min", type: "number", default: "0", description: "The value of an empty bar." },
  { name: "max", type: "number", default: "100", description: "The value of a full bar." },
  {
    name: "segments",
    type: "number",
    description: "Draws the bar as this many blocks instead of one line.",
  },
  {
    name: "aria-label, aria-labelledby",
    type: "string",
    description: "Its name for screen readers. Set one of them.",
  },
  { name: "className", type: "string", description: "Extra Tailwind classes." },
];

export function ProgressPage() {
  return (
    <Page title="Progress" stage="progress" intro="Shows how far along something is.">
      <Example
        title="Basic"
        description="Put the numbers in text beside it, for people who can't judge the bar."
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="In segments"
        description="Suits a game's health bar or a deploy in steps."
        component={SegmentsExample}
        source={segmentsSource}
      />
      <Example
        title="When you don't know how long"
        description="For something short, use the loading state of a Button instead."
        component={UnknownExample}
        source={unknownSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
