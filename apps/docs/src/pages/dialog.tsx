import { Example } from "../components/example";
import { Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import ConfirmExample from "../examples/dialog/confirm";
import confirmSource from "../examples/dialog/confirm?raw";
import FormExample from "../examples/dialog/form";
import formSource from "../examples/dialog/form?raw";

const props: PropDoc[] = [
  { name: "Dialog open", type: "boolean", description: "Whether it's open, when you control it." },
  {
    name: "Dialog onOpenChange",
    type: "(open: boolean) => void",
    description: "Called when it opens or closes.",
  },
  {
    name: "DialogTrigger render",
    type: "ReactElement",
    description: "What opens the dialog, such as <Button />.",
  },
  {
    name: "DialogClose render",
    type: "ReactElement",
    description: "What closes the dialog, such as <Button />.",
  },
  {
    name: "DialogContent closeLabel",
    type: "string",
    description: "What screen readers call the close button in the corner.",
    default: '"Close"',
  },
  {
    name: "DialogContent className",
    type: "string",
    description: "Extra Tailwind classes, such as a wider max-width.",
  },
];

export function DialogPage() {
  return (
    <Page
      title="Dialog"
      stage="dialog"
      intro="Asks a question or shows a short form on top of the page."
    >
      <Example
        title="Confirm"
        description="Name the thing that will be deleted, and repeat the action on the button instead of writing OK."
        component={ConfirmExample}
        source={confirmSource}
      />
      <Example
        title="With a form"
        description="Control open yourself to close the dialog once the form is saved."
        component={FormExample}
        source={formSource}
      />
      <Section title="Props">
        <Text>Every dialog needs a DialogTitle, because screen readers use it as the name.</Text>
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
