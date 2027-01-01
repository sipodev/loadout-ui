import { Example } from "../components/example";
import { Page, Section } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/field/basic";
import basicSource from "../examples/field/basic?raw";
import ErrorExample from "../examples/field/error";
import errorSource from "../examples/field/error?raw";
import LabelOnlyExample from "../examples/field/label-only";
import labelOnlySource from "../examples/field/label-only?raw";

const props: PropDoc[] = [
  { name: "label", type: "ReactNode", description: "Names the control." },
  { name: "description", type: "ReactNode", description: "Help that stays visible." },
  {
    name: "error",
    type: "ReactNode",
    description: "What is wrong. Setting it marks the control as invalid.",
  },
  {
    name: "disabled",
    type: "boolean",
    description: "Disables the control inside.",
    default: "false",
  },
  { name: "name", type: "string", description: "Identifies the value in a Form." },
  {
    name: "validate",
    type: "(value, formValues) => string | null",
    description: "Checks the value in a Form. Return what is wrong, or nothing.",
  },
  { name: "className", type: "string", description: "Extra Tailwind classes for the wrapper." },
  {
    name: "children",
    type: "ReactNode",
    description: "One Input, Textarea, Select, Checkbox, RadioGroup or Switch.",
  },
];

export function FieldPage() {
  return (
    <Page
      title="Field"
      stage="field"
      intro="Gives a control its label, help and error, and connects them for screen readers."
    >
      <Example
        title="Label and description"
        description="Use the description for help people need while they type, such as the format. A placeholder disappears as soon as they start."
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="Error"
        description="Say what is wrong and how to fix it. The description stays visible, since it often helps."
        component={ErrorExample}
        source={errorSource}
      />
      <Example
        title="Label on its own"
        description="Field covers most forms. For a layout it doesn't fit, use Label and point it at the control's id."
        component={LabelOnlyExample}
        source={labelOnlySource}
      />
      <Section title="Props">
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
