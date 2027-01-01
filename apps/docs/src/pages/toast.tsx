import { Example } from "../components/example";
import { CodeBlock } from "../components/code-block";
import { InlineCode, Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/toast/basic";
import basicSource from "../examples/toast/basic?raw";
import UndoExample from "../examples/toast/undo";
import undoSource from "../examples/toast/undo?raw";
import ProgressExample from "../examples/toast/progress";
import progressSource from "../examples/toast/progress?raw";

const props: PropDoc[] = [
  { name: "title", type: "ReactNode", description: "What happened." },
  {
    name: "description",
    type: "ReactNode",
    description: "More detail, or how to fix what went wrong.",
  },
  {
    name: "type",
    type: '"success" | "error"',
    description: "Adds an icon. Screen readers read an error out at once.",
  },
  {
    name: "action",
    type: "{ label, onClick }",
    description: "A button in the message, such as Undo.",
  },
  {
    name: "timeout",
    type: "number",
    description: "How long it stays, in milliseconds. 0 keeps it until it's closed.",
    default: "5000",
  },
  { name: "id", type: "string", description: "Replaces the message that has the same id." },
  {
    name: "Toaster limit",
    type: "number",
    description: "How many messages show at once.",
    default: "3",
  },
  {
    name: "Toaster label",
    type: "string",
    description: "What screen readers call the area with the messages.",
    default: '"Notifications"',
  },
  {
    name: "Toaster closeLabel",
    type: "string",
    description: "What screen readers call the close button.",
    default: '"Close"',
  },
  {
    name: "Toaster className",
    type: "string",
    description: "Extra Tailwind classes, such as another corner.",
  },
];

export function ToastPage() {
  return (
    <Page
      title="Toast"
      stage="toast"
      intro="A short message in the corner that says what just happened."
    >
      <Section title="Set up">
        <Text>
          Put one <InlineCode>Toaster</InlineCode> in your app, near the root. Then call{" "}
          <InlineCode>showToast</InlineCode> from anywhere, also outside React.
        </Text>
        <CodeBlock
          label="Toaster code"
          code={`import { Toaster } from "@/components/ui/toast";

export function App() {
  return (
    <>
      <Pages />
      <Toaster />
    </>
  );
}`}
        />
      </Section>
      <Example
        title="Success and error"
        description="Errors stay until they're closed. Other messages close after 5 seconds, and wait while the pointer or focus is on them."
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="With an action"
        description="A message with a button stays for 10 seconds."
        component={UndoExample}
        source={undoSource}
      />
      <Example
        title="Progress"
        description="Use the same id to replace a message."
        component={ProgressExample}
        source={progressSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
        <Text>
          <InlineCode>showToast</InlineCode> returns the message's id. Pass it to{" "}
          <InlineCode>closeToast</InlineCode> to close that message, or pass nothing to close all of
          them.
        </Text>
        <Text>
          Keyboard users reach the messages with F6. Don't use a message for something people must
          answer. Use a Dialog.
        </Text>
      </Section>
    </Page>
  );
}
