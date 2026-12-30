import { Example } from "../components/example";
import { Page, Section } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/switch/basic";
import basicSource from "../examples/switch/basic?raw";
import DescriptionExample from "../examples/switch/description";
import descriptionSource from "../examples/switch/description?raw";

const props: PropDoc[] = [
  { name: "children", type: "ReactNode", description: "The label." },
  { name: "checked", type: "boolean", description: "Whether it's on, when you control it." },
  {
    name: "defaultChecked",
    type: "boolean",
    description: "Whether it starts on.",
    default: "false",
  },
  {
    name: "onCheckedChange",
    type: "(checked: boolean) => void",
    description: "Called when it's turned on or off.",
  },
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
    description: "Extra Tailwind classes for the whole control, label included.",
  },
];

export function SwitchPage() {
  return (
    <Page title="Switch" stage="switch" intro="Turns a setting on or off right away.">
      <Example
        title="Basic"
        description="Use it when the change happens at once. If people press a save button afterwards, use a Checkbox."
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="With a description"
        description="Put it in a Field to say what the setting does."
        component={DescriptionExample}
        source={descriptionSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
