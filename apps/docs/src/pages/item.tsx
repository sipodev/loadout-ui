import { Example } from "../components/example";
import { Page, Section } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/item/basic";
import basicSource from "../examples/item/basic?raw";
import LinkExample from "../examples/item/link";
import linkSource from "../examples/item/link?raw";
import SettingExample from "../examples/item/setting";
import settingSource from "../examples/item/setting?raw";

const props: PropDoc[] = [
  { name: "title", type: "ReactNode", description: "What it is." },
  { name: "description", type: "ReactNode", description: "One or two lines about it." },
  { name: "media", type: "ReactNode", description: "An icon or an img before the text." },
  {
    name: "action",
    type: "ReactNode",
    description: "What people can do with it, such as a Button.",
  },
  { name: "href", type: "string", description: "Makes the whole item a link." },
  {
    name: "render",
    type: "ReactElement",
    description: 'Makes it a router\'s link, such as <Link to="/team" />.',
  },
  {
    name: "variant",
    type: '"plain" | "outline"',
    description: "Whether it has a box of its own.",
    default: '"plain"',
  },
  {
    name: "ItemList divided",
    type: "boolean",
    description: "Draws a line between the items.",
    default: "false",
  },
];

export function ItemPage() {
  return (
    <Page
      title="Item"
      stage="item"
      intro={"One thing in a few words, with room for a picture and an action."}
    >
      <Example
        title="In a list"
        description={"Put items in an ItemList. Set divided for a line between them."}
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="As links"
        description={
          "Give an item an href, or render with a router's link. The whole item then goes there."
        }
        component={LinkExample}
        source={linkSource}
      />
      <Example
        title="With a setting"
        description={"The action can be any control, such as a Switch."}
        component={SettingExample}
        source={settingSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
