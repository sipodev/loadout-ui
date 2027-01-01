import { Example } from "../components/example";
import { Page, Section } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/combobox/basic";
import basicSource from "../examples/combobox/basic?raw";
import IconsExample from "../examples/combobox/icons";
import iconsSource from "../examples/combobox/icons?raw";
import LoadExample from "../examples/combobox/load";
import loadSource from "../examples/combobox/load?raw";

const props: PropDoc[] = [
  {
    name: "items",
    type: "{ value: string; label: string; icon?: ReactNode; disabled?: boolean }[]",
    description: "The options, in order.",
  },
  { name: "value", type: "string | null", description: "The picked value, when you control it." },
  { name: "defaultValue", type: "string | null", description: "The value picked at the start." },
  {
    name: "onValueChange",
    type: "(value: string | null) => void",
    description: "Called when another option is picked, and with null when the box is emptied.",
  },
  {
    name: "onSearch",
    type: "(text: string) => void",
    description: "Called with every change of the text.",
  },
  { name: "placeholder", type: "string", description: "Shown while the box is empty." },
  {
    name: "emptyText",
    type: "ReactNode",
    description: "Shown when no option matches.",
    default: '"Nothing found"',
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
    type: "{ clear?: string; open?: string }",
    description: "The names of its two buttons in another language.",
  },
];

export function ComboboxPage() {
  return (
    <Page
      title="Combobox"
      stage="combobox"
      intro={"Picks one option from a long list, which gets shorter while people type."}
    >
      <Example
        title="Basic"
        description={
          "Good for more options than fit on the screen. For a short list, use a Select."
        }
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="With icons"
        description={"Give an option an icon beside its label. People search in the label."}
        component={IconsExample}
        source={iconsSource}
      />
      <Example
        title="Loaded while typing"
        description={
          "Use onSearch to ask your server for options, and keep the picked option among the items."
        }
        component={LoadExample}
        source={loadSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
