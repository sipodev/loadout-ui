import { Example } from "../components/example";
import { Page, Section } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import LevelsExample from "../examples/heading/levels";
import levelsSource from "../examples/heading/levels?raw";

const props: PropDoc[] = [
  {
    name: "level",
    type: "1 | 2 | 3 | 4 | 5 | 6",
    description: "Its place in the page's outline. Use 1 once, for the page title.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg" | "xl"',
    default: "From the level",
    description: "How large it looks.",
  },
  { name: "className", type: "string", description: "Extra Tailwind classes." },
  { name: "...props", type: 'ComponentProps<"h1">', description: "Passed to the heading." },
];

export function HeadingPage() {
  return (
    <Page title="Heading" stage="heading" intro="A heading in the theme's own font.">
      <Example
        title="Sizes"
        description="Pick the level by where the heading sits on the page, since screen reader users jump between levels. If it then looks too large or small, set the size."
        component={LevelsExample}
        source={levelsSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
