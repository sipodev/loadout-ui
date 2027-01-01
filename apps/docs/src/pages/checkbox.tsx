import { Example } from "../components/example";
import { Page, Section } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/checkbox/basic";
import basicSource from "../examples/checkbox/basic?raw";
import MixedExample from "../examples/checkbox/mixed";
import mixedSource from "../examples/checkbox/mixed?raw";
import ErrorExample from "../examples/checkbox/error";
import errorSource from "../examples/checkbox/error?raw";

const props: PropDoc[] = [
  { name: "children", type: "ReactNode", description: "The label." },
  { name: "checked", type: "boolean", description: "Whether it's ticked, when you control it." },
  {
    name: "defaultChecked",
    type: "boolean",
    description: "Whether it starts ticked.",
    default: "false",
  },
  {
    name: "onCheckedChange",
    type: "(checked: boolean) => void",
    description: "Called when it's ticked or unticked.",
  },
  {
    name: "indeterminate",
    type: "boolean",
    description: "Shows the mixed state.",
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
    name: "className",
    type: "string",
    description: "Extra Tailwind classes for the whole control, label included.",
  },
];

export function CheckboxPage() {
  return (
    <Page
      title="Checkbox"
      stage="checkbox"
      intro="Turns one option on or off, or picks several from a list."
    >
      <Example
        title="Basic"
        description="Write the label so that ticking the box means yes."
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="Mixed"
        description="Use indeterminate on a parent when only some of its options are ticked."
        component={MixedExample}
        source={mixedSource}
      />
      <Example
        title="Error"
        description="Put the checkbox in a Field to show an error."
        component={ErrorExample}
        source={errorSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
