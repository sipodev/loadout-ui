import { Example } from "../components/example";
import { InlineCode, Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/input/basic";
import basicSource from "../examples/input/basic?raw";
import DisabledExample from "../examples/input/disabled";
import disabledSource from "../examples/input/disabled?raw";

const props: PropDoc[] = [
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
    <Page title="Input" intro="A text box for one line, such as a name or an email address.">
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
      <Section title="Props">
        <Text>
          Input also takes every prop of an <InlineCode>{"<input>"}</InlineCode>.
        </Text>
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
