import { Example } from "../components/example";
import { CodeBlock } from "../components/code-block";
import { InlineCode, Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import RowsExample from "../examples/form-validation/rows";
import rowsSource from "../examples/form-validation/rows?raw";
import SignUpExample from "../examples/form-validation/sign-up";
import signUpSource from "../examples/form-validation/sign-up?raw";
import StepsExample from "../examples/form-validation/steps";
import stepsSource from "../examples/form-validation/steps?raw";

const fieldProps: PropDoc[] = [
  { name: "control", type: "Control", description: "The form's control, from useForm." },
  {
    name: "name",
    type: "string",
    description: "The value this field edits, such as email or people.0.email.",
  },
  {
    name: "children",
    type: "(field) => ReactNode",
    description:
      "Renders the control. Spread the field on Input and Textarea. Select, Combobox, DatePicker, Checkbox, RadioGroup and Switch each have a helper, such as selectProps(field).",
  },
  {
    name: "label, description, disabled, className",
    type: "See Field",
    description: "Work as they do on Field.",
  },
];

export function FormValidationPage() {
  return (
    <Page
      title="Form validation"
      intro="For forms with their own rules and messages. React Hook Form handles the values, and Zod describes what is valid."
    >
      <Section title="Install">
        <Text>
          These parts come from <InlineCode>loadoutui/hook-form</InlineCode>, so apps that don't use
          them don't need the extra packages.
        </Text>
        <CodeBlock
          label="Install command"
          code="pnpm add react-hook-form zod @hookform/resolvers"
        />
      </Section>
      <Example
        title="Sign-up"
        description="Rules for one field, a rule that compares two fields, and an error that only the server can find."
        component={SignUpExample}
        source={signUpSource}
      />
      <Example
        title="Rows people can add"
        description="A list of any length, where each row is checked against the others. Enter the same email twice to see it."
        component={RowsExample}
        source={rowsSource}
      />
      <Example
        title="Several steps"
        description="Each step is checked before the next one opens, and going back keeps what was filled in."
        component={StepsExample}
        source={stepsSource}
      />
      <Section title="HookForm">
        <Text>
          Give it <InlineCode>form</InlineCode>, which is what <InlineCode>useForm</InlineCode>{" "}
          returned, and <InlineCode>onSubmit</InlineCode>, which gets the checked values. Other
          props go to the form.
        </Text>
      </Section>
      <Section title="HookFormField props">
        <PropsTable props={fieldProps} />
      </Section>
    </Page>
  );
}
