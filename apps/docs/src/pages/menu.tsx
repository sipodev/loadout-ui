import { Example } from "../components/example";
import { Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/menu/basic";
import basicSource from "../examples/menu/basic?raw";
import OptionsExample from "../examples/menu/options";
import optionsSource from "../examples/menu/options?raw";
import IconsExample from "../examples/menu/icons";
import iconsSource from "../examples/menu/icons?raw";

const props: PropDoc[] = [
  {
    name: "MenuTrigger render",
    type: "ReactElement",
    description: "What opens the menu, such as <Button />.",
  },
  {
    name: "MenuContent side",
    type: '"top" | "right" | "bottom" | "left"',
    description: "The side of the trigger it opens on, if there is room.",
    default: '"bottom"',
  },
  {
    name: "MenuContent align",
    type: '"start" | "center" | "end"',
    description: "The edge of the trigger it lines up with.",
    default: '"start"',
  },
  {
    name: "MenuItem onClick",
    type: "() => void",
    description: "Runs the action. The menu then closes.",
  },
  {
    name: "MenuItem destructive",
    type: "boolean",
    description: "Marks an action that removes something.",
    default: "false",
  },
  {
    name: "MenuItem disabled",
    type: "boolean",
    description: "Stops it from being used.",
    default: "false",
  },
  { name: "MenuLinkItem href", type: "string", description: "The page it goes to." },
  {
    name: "MenuLinkItem render",
    type: "ReactElement",
    description: 'A router\'s link, such as <Link to="/settings" />.',
  },
  {
    name: "MenuCheckboxItem checked",
    type: "boolean",
    description: "Whether it's ticked, when you control it.",
  },
  {
    name: "MenuCheckboxItem onCheckedChange",
    type: "(checked: boolean) => void",
    description: "Called when it's ticked or unticked.",
  },
  { name: "MenuGroup label", type: "ReactNode", description: "Names the items inside." },
];

export function MenuPage() {
  return (
    <Page title="Menu" stage="menu" intro="A list of actions that opens from a button.">
      <Example
        title="Actions"
        description="Put the action that removes something last, apart from the others."
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="Options to tick"
        description="The menu stays open, so people can change several at once."
        component={OptionsExample}
        source={optionsSource}
      />
      <Example
        title="With icons"
        description="Give every action an icon or none, so the text lines up."
        component={IconsExample}
        source={iconsSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
        <Text>To pick one value and show it, use a Select instead.</Text>
      </Section>
    </Page>
  );
}
