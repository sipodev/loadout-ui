import { Link } from "react-router";

import { Example } from "../components/example";
import { InlineCode, Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/form/basic";
import basicSource from "../examples/form/basic?raw";
import ServerErrorExample from "../examples/form/server-error";
import serverErrorSource from "../examples/form/server-error?raw";

const props: PropDoc[] = [
  {
    name: "onFormSubmit",
    type: "(values) => errors | void",
    description:
      "Called with the values by Field name, once all are valid. Can be async. Return messages by Field name to show them.",
  },
  {
    name: "errors",
    type: "Record<string, string>",
    description: "Messages by Field name, for a form that uses action instead of onFormSubmit.",
  },
  {
    name: "validationMode",
    type: '"onSubmit" | "onBlur" | "onChange"',
    default: '"onSubmit"',
    description: "When fields are first checked.",
  },
  { name: "className", type: "string", description: "Extra Tailwind classes." },
  { name: "...props", type: 'ComponentProps<"form">', description: "Passed to the form." },
];

export function FormPage() {
  return (
    <Page
      title="Form"
      equip="form"
      intro="Collects the values of its fields, checks them, and moves focus to the first problem."
    >
      <Example
        title="Contact form"
        description="Give each Field a name. The browser's own rules, such as required and type, decide what is valid, and their messages appear in the reader's language. Press the button with the form empty to see them."
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="Errors from the server"
        description="Return messages by field name to show what your server found. Editing the field clears its message."
        component={ServerErrorExample}
        source={serverErrorSource}
      />
      <Section title="More complex forms">
        <Text>
          For your own messages, rules between fields, rows people can add, or several steps, see{" "}
          <Link
            to="/components/form-validation"
            className="focus-ring underline underline-offset-4"
          >
            Form validation
          </Link>
          . For a single extra rule, give a Field a <InlineCode>validate</InlineCode> function.
        </Text>
      </Section>
      <Section title="Props">
        <PropsTable props={props} />
        <Text>
          <InlineCode>FormSubmit</InlineCode> takes the same props as Button and shows a spinner
          while the form is being submitted. <InlineCode>FormActions</InlineCode> lays out the
          buttons at the end.
        </Text>
      </Section>
    </Page>
  );
}
