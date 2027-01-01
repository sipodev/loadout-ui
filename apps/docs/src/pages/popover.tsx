import { Example } from "../components/example";
import { Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/popover/basic";
import basicSource from "../examples/popover/basic?raw";
import FormExample from "../examples/popover/form";
import formSource from "../examples/popover/form?raw";

const props: PropDoc[] = [
  { name: "open", type: "boolean", description: "Whether it shows, when you control it." },
  {
    name: "onOpenChange",
    type: "(open: boolean) => void",
    description: "Called when it opens or closes.",
  },
  {
    name: "PopoverTrigger render",
    type: "ReactElement",
    description: "What opens it, such as <Button />.",
  },
  {
    name: "PopoverContent side",
    type: '"top" | "right" | "bottom" | "left"',
    description: "The side of the trigger it opens on, if there is room.",
    default: '"bottom"',
  },
  {
    name: "PopoverContent align",
    type: '"start" | "center" | "end"',
    description: "The edge of the trigger it lines up with.",
    default: '"center"',
  },
  {
    name: "PopoverContent className",
    type: "string",
    description: "Extra Tailwind classes, such as a width.",
  },
];

export function PopoverPage() {
  return (
    <Page
      title="Popover"
      stage="popover"
      intro={"A small box with anything in it, which opens from a button."}
    >
      <Example
        title="Basic"
        description={"The page stays usable behind it, and a click outside closes it."}
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="With options"
        description={"Use PopoverClose for a button that closes it."}
        component={FormExample}
        source={formSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
        <Text>
          {
            "Every popover needs a name: a PopoverTitle, or aria-label on PopoverContent. For a list of actions, use a Menu. For something people have to answer first, use a Dialog."
          }
        </Text>
      </Section>
    </Page>
  );
}
