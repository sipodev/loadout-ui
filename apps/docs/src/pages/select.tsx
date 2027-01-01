import { Example } from "../components/example";
import { Page, Section } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/select/basic";
import basicSource from "../examples/select/basic?raw";
import ControlledExample from "../examples/select/controlled";
import controlledSource from "../examples/select/controlled?raw";
import IconsExample from "../examples/select/icons";
import iconsSource from "../examples/select/icons?raw";

const props: PropDoc[] = [
  {
    name: "items",
    type: "{ value: string; label: ReactNode; disabled?: boolean }[]",
    description: "The options, in order.",
  },
  { name: "value", type: "string | null", description: "The picked value, when you control it." },
  { name: "defaultValue", type: "string | null", description: "The value picked at the start." },
  {
    name: "onValueChange",
    type: "(value: string) => void",
    description: "Called when another option is picked.",
  },
  { name: "placeholder", type: "ReactNode", description: "Shown until something is picked." },
  {
    name: "disabled",
    type: "boolean",
    description: "Stops it from being changed.",
    default: "false",
  },
  { name: "name", type: "string", description: "The name it's submitted under in a form." },
  {
    name: "className",
    type: "string",
    description: "Extra Tailwind classes for the box, such as a width.",
  },
];

export function SelectPage() {
  return (
    <Page title="Select" stage="select" intro="Picks one option from a list.">
      <Example
        title="Basic"
        description="Good for about five options or more. With fewer, radio buttons show every choice at once."
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="Controlled"
        description="Pass value and onValueChange to keep the choice in your own state."
        component={ControlledExample}
        source={controlledSource}
      />
      <Example
        title="With icons"
        description="A label can hold an icon beside its text."
        component={IconsExample}
        source={iconsSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
