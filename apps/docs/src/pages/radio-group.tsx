import { Example } from "../components/example";
import { Page, Section } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/radio-group/basic";
import basicSource from "../examples/radio-group/basic?raw";
import RowExample from "../examples/radio-group/row";
import rowSource from "../examples/radio-group/row?raw";

const props: PropDoc[] = [
  {
    name: "items",
    type: "{ value, label, description?, disabled? }[]",
    description: "The options.",
  },
  { name: "value", type: "string | null", description: "The picked option, when you control it." },
  { name: "defaultValue", type: "string | null", description: "The option picked at the start." },
  {
    name: "onValueChange",
    type: "(value) => void",
    description: "Called when another option is picked.",
  },
  {
    name: "disabled",
    type: "boolean",
    description: "Stops it from being changed.",
    default: "false",
  },
  {
    name: "required",
    type: "boolean",
    description: "Makes a Form ask for an option.",
    default: "false",
  },
  { name: "name", type: "string", description: "The name it's submitted under in a form." },
  { name: "className", type: "string", description: "Extra Tailwind classes." },
];

export function RadioGroupPage() {
  return (
    <Page
      title="Radio group"
      stage="radio-group"
      intro="Picks one option from a few that are all visible. For more than about five, use a Select."
    >
      <Example
        title="Basic"
        description="Put it in a Field to give the group a name. A description helps people compare the options."
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="In a row"
        description="Short options can sit side by side."
        component={RowExample}
        source={rowSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
