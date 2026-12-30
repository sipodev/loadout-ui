import { Example } from "../components/example";
import { Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/card/basic";
import basicSource from "../examples/card/basic?raw";
import FormExample from "../examples/card/form";
import formSource from "../examples/card/form?raw";

const props: PropDoc[] = [
  {
    name: "CardTitle render",
    type: "ReactElement",
    description: "Changes the heading level to fit the page, such as <h2 />.",
    default: "<h3 />",
  },
  {
    name: "className",
    type: "string",
    description: "Extra Tailwind classes. They win over the component's own.",
  },
];

export function CardPage() {
  return (
    <Page title="Card" stage="card" intro="Groups related content and the actions for it.">
      <Example
        title="Basic"
        description="Every part is optional. The footer lines its buttons up on the right."
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="With a form"
        description="Wrap the parts in a form to make the footer button submit it."
        component={FormExample}
        source={formSource}
      />
      <Section title="Props">
        <Text>Each part also takes every prop of the element it renders.</Text>
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
