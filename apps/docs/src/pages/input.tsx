import { Example } from "../components/example";
import { InlineCode, Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/input/basic";
import basicSource from "../examples/input/basic?raw";
import DisabledExample from "../examples/input/disabled";
import disabledSource from "../examples/input/disabled?raw";
import ButtonExample from "../examples/input/button";
import buttonSource from "../examples/input/button?raw";
import IconsExample from "../examples/input/icons";
import iconsSource from "../examples/input/icons?raw";

const props: PropDoc[] = [
  {
    name: "start",
    type: "ReactNode",
    description: "Shown inside the box before the text, such as an icon.",
  },
  {
    name: "end",
    type: "ReactNode",
    description: "Shown inside the box after the text, such as an icon or a small IconButton.",
  },
  {
    name: "onValueChange",
    type: "(value: string) => void",
    description: "Called with the new text on every change.",
  },
  {
    name: "className",
    type: "string",
    description: "Extra Tailwind classes. They win over the component's own.",
  },
];

export function InputPage() {
  return (
    <Page
      title="Input"
      stage="input"
      intro="A text box for one line, such as a name or an email address."
    >
      <Example
        title="Basic"
        description="Set type so phones show the right keyboard, and autoComplete so browsers can fill it in."
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="Disabled"
        description="Say why it can't be changed, and who can change it."
        component={DisabledExample}
        source={disabledSource}
      />
      <Example
        title="With icons"
        description="Use start and end to put an icon inside the box. Keep the label, because an icon alone doesn't say what to fill in."
        component={IconsExample}
        source={iconsSource}
      />
      <Example
        title="With a button"
        description="A small ghost IconButton fits inside too, for example to show a password or clear a search."
        component={ButtonExample}
        source={buttonSource}
      />
      <Section title="Props">
        <Text>
          Input also takes every prop of an <InlineCode>{"<input>"}</InlineCode>.
        </Text>
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
