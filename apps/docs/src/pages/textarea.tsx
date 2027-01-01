import { Example } from "../components/example";
import { InlineCode, Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/textarea/basic";
import basicSource from "../examples/textarea/basic?raw";

const props: PropDoc[] = [
  { name: "rows", type: "number", description: "Height in lines of text.", default: "3" },
  {
    name: "className",
    type: "string",
    description: "Extra Tailwind classes. They win over the component's own.",
  },
];

export function TextareaPage() {
  return (
    <Page
      title="Textarea"
      stage="textarea"
      intro="A text box for several lines, such as a note or a description."
    >
      <Example
        title="Basic"
        description="Set rows to the length you expect. People can drag the corner to make it taller."
        component={BasicExample}
        source={basicSource}
      />
      <Section title="Props">
        <Text>
          Textarea also takes every prop of a <InlineCode>{"<textarea>"}</InlineCode>.
        </Text>
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
