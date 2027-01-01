import { Example } from "../components/example";
import { Page, Section } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/accordion/basic";
import basicSource from "../examples/accordion/basic?raw";
import MultipleExample from "../examples/accordion/multiple";
import multipleSource from "../examples/accordion/multiple?raw";

const props: PropDoc[] = [
  {
    name: "multiple",
    type: "boolean",
    description: "Lets several sections be open at the same time.",
    default: "false",
  },
  { name: "defaultValue", type: "string[]", description: "The sections open at the start." },
  { name: "value", type: "string[]", description: "The open sections, when you control them." },
  {
    name: "onValueChange",
    type: "(value: string[]) => void",
    description: "Called when a section opens or closes.",
  },
  {
    name: "level",
    type: "2 | 3 | 4 | 5 | 6",
    description: "The heading level of the titles, to fit the page's outline.",
    default: "3",
  },
  { name: "AccordionItem value", type: "string", description: "Identifies the section." },
  {
    name: "AccordionItem disabled",
    type: "boolean",
    description: "Stops it from being opened or closed.",
    default: "false",
  },
];

export function AccordionPage() {
  return (
    <Page
      title="Accordion"
      stage="accordion"
      intro={"Sections that open and close under their titles."}
    >
      <Example
        title="One at a time"
        description={"Opening one section closes the other. Good for questions and answers."}
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="Several open"
        description={"Set multiple when people compare sections, such as filters."}
        component={MultipleExample}
        source={multipleSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
