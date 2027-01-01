import { Example } from "../components/example";
import { Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/tooltip/basic";
import basicSource from "../examples/tooltip/basic?raw";
import IconButtonExample from "../examples/tooltip/icon-button";
import iconButtonSource from "../examples/tooltip/icon-button?raw";

const props: PropDoc[] = [
  { name: "content", type: "ReactNode", description: "The hint." },
  {
    name: "children",
    type: "ReactElement",
    description: "One control that can have focus, such as a Button.",
  },
  {
    name: "side",
    type: '"top" | "right" | "bottom" | "left"',
    description: "The side it opens on, if there is room.",
    default: '"top"',
  },
  {
    name: "delay",
    type: "number",
    description: "How long the pointer rests before it opens, in milliseconds.",
    default: "600",
  },
  { name: "className", type: "string", description: "Extra Tailwind classes." },
];

export function TooltipPage() {
  return (
    <Page
      title="Tooltip"
      stage="tooltip"
      intro="A short hint for a control, on hover and keyboard focus."
    >
      <Example
        title="Basic"
        description="Keep it to a few words, and leave out anything people need. Touch screens don't show tooltips."
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="On an icon button"
        description="The tooltip doesn't name the button, so give the button an aria-label too."
        component={IconButtonExample}
        source={iconButtonSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
        <Text>
          A disabled Button has no tooltip, because it can't be focused. Say why it's disabled in
          text next to it.
        </Text>
      </Section>
    </Page>
  );
}
