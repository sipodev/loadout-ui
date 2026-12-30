import { Example } from "../components/example";
import { Page, Section } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/tabs/basic";
import basicSource from "../examples/tabs/basic?raw";
import IconsExample from "../examples/tabs/icons";
import iconsSource from "../examples/tabs/icons?raw";

const props: PropDoc[] = [
  { name: "Tabs value", type: "string", description: "The picked tab, when you control it." },
  { name: "Tabs defaultValue", type: "string", description: "The tab picked at the start." },
  {
    name: "Tabs onValueChange",
    type: "(value: string) => void",
    description: "Called when another tab is picked.",
  },
  {
    name: "TabsList aria-label",
    type: "string",
    description: "Names the group of tabs for screen readers.",
  },
  { name: "Tab value", type: "string", description: "Which panel the tab shows." },
  {
    name: "Tab disabled",
    type: "boolean",
    description: "Stops the tab from being picked.",
    default: "false",
  },
  { name: "TabsPanel value", type: "string", description: "The tab this panel belongs to." },
  {
    name: "TabsPanel keepMounted",
    type: "boolean",
    description: "Keeps a hidden panel in the page, so what was typed in it isn't lost.",
    default: "false",
  },
];

export function TabsPage() {
  return (
    <Page
      title="Tabs"
      stage="tabs"
      intro="Switches between views of the same thing without leaving the page."
    >
      <Example
        title="Basic"
        description="Give each Tab a value and add a TabsPanel with the same value."
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="With icons"
        description="Put an icon before the text of each Tab."
        component={IconsExample}
        source={iconsSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
