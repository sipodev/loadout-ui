import { Example } from "../components/example";
import { Page, Section } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import IconExample from "../examples/badge/icon";
import iconSource from "../examples/badge/icon?raw";
import VariantsExample from "../examples/badge/variants";
import variantsSource from "../examples/badge/variants?raw";

const props: PropDoc[] = [
  {
    name: "variant",
    type: '"primary" | "secondary" | "outline" | "destructive"',
    default: '"secondary"',
    description: "How much it stands out.",
  },
  { name: "className", type: "string", description: "Extra Tailwind classes." },
  { name: "...props", type: 'ComponentProps<"span">', description: "Passed to the badge." },
];

export function BadgePage() {
  return (
    <Page title="Badge" stage="badge" intro="A short label for a status, a count or a category.">
      <Example
        title="Variants"
        description="Say the status in words, so the colour is never the only sign of it."
        component={VariantsExample}
        source={variantsSource}
      />
      <Example
        title="With icons"
        description="An icon takes the size that fits the text."
        component={IconExample}
        source={iconSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
