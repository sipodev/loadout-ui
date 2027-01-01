# Forms

- Start with `Form`. It uses the browser's own rules, such as `required`, `type="email"` and `minLength`.
- Use `HookForm` when the form needs a schema, rules across fields, rows people can add, or several steps.
- For the look of a single control, see [components.md](components.md).

## Form

- Each `Field` needs a `name`. Put it on the Field, not on the control.
- `onFormSubmit` gets the values by name once every field is valid. It also prevents the page from
  reloading, so don't call `preventDefault`.
- Return an object with messages by field name to show errors from the server. Focus moves to the first one.
- While the returned promise is pending, `FormSubmit` shows a spinner, so you need no loading state.
- `validationMode`: `onSubmit`, `onBlur` or `onChange`
- `validate` on a Field returns what is wrong, or nothing
- `errors` is for a form that submits with `action` instead

```tsx
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Form, FormActions, FormSubmit } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { showToast } from "@/components/ui/toast";

interface Invite {
  email: string;
  role: string;
  notify: boolean;
}

const roles = [
  { value: "viewer", label: "Can view" },
  { value: "editor", label: "Can edit" },
];

export function InviteForm({ send }: { send: (invite: Invite) => Promise<{ taken: boolean }> }) {
  async function submit(values: Invite) {
    const { taken } = await send(values);
    if (taken) return { email: "This person is already on the team." };
    showToast({ type: "success", title: "Invite sent" });
    return undefined;
  }

  return (
    <Form onFormSubmit={submit} className="max-w-md">
      <Field
        name="email"
        label="Email"
        validate={(value) =>
          String(value).endsWith("@example.com") ? undefined : "Use an example.com address."
        }
      >
        <Input type="email" autoComplete="email" required />
      </Field>
      <Field name="role" label="Access">
        <Select items={roles} placeholder="Pick one" required />
      </Field>
      <Field name="notify">
        <Checkbox>Tell me when they join</Checkbox>
      </Field>
      <FormActions>
        <FormSubmit>Send invite</FormSubmit>
      </FormActions>
    </Form>
  );
}
```

## HookForm, for React Hook Form

The app installs these itself:

```sh
npm install react-hook-form zod @hookform/resolvers
```

- `HookForm` takes `form`, which is what `useForm` returned, and `onSubmit`, which gets the checked values.
- `HookFormField` takes `control`, `name` and Field's `label` and `description`. It shows the error itself.
- Its child is a function. How to pass the field on depends on the control:

| Control            | Write                                        |
| ------------------ | -------------------------------------------- |
| Input and Textarea | `<Input {...field} />`                       |
| Select             | `<Select {...selectProps(field)} />`         |
| Checkbox           | `<Checkbox {...checkboxProps(field)}>`       |
| Combobox           | `<Combobox {...comboboxProps(field)} />`     |
| DatePicker         | `<DatePicker {...datePickerProps(field)} />` |
| RadioGroup         | `<RadioGroup {...radioGroupProps(field)} />` |
| Switch             | `<Switch {...switchProps(field)}>`           |

- Give every value a default in `defaultValues`: `""` for text and Select, `false` for Checkbox and Switch.
- For an error from the server, call `form.setError(name, { message }, { shouldFocus: true })`.

```tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { Checkbox } from "@/components/ui/checkbox";
import { FormActions, FormSubmit } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { checkboxProps, HookForm, HookFormField, selectProps } from "@/components/ui/hook-form";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  email: z.email("Enter an email address."),
  role: z.enum(["viewer", "editor"], "Pick what they can do."),
  terms: z.boolean().refine((accepted) => accepted, "Accept the terms to continue."),
});

const roles = [
  { value: "viewer", label: "Can view" },
  { value: "editor", label: "Can edit" },
] as const;

export function JoinForm({ save }: { save: (values: z.infer<typeof schema>) => Promise<void> }) {
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", role: "viewer", terms: false },
  });
  const { control } = form;

  return (
    <HookForm form={form} onSubmit={save} className="max-w-md">
      <HookFormField control={control} name="email" label="Email">
        {(field) => <Input {...field} type="email" autoComplete="email" />}
      </HookFormField>
      <HookFormField control={control} name="role" label="Access">
        {(field) => <Select {...selectProps(field)} items={roles} />}
      </HookFormField>
      <HookFormField control={control} name="terms">
        {(field) => <Checkbox {...checkboxProps(field)}>I accept the terms</Checkbox>}
      </HookFormField>
      <FormActions>
        <FormSubmit>Join</FormSubmit>
      </FormActions>
    </HookForm>
  );
}
```

Examples of rows people can add and of several steps are at
`https://loadout-ui.web.app/components/form-validation`.
