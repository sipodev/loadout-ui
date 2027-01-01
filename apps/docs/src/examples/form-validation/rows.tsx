import { useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { FormActions, FormSubmit } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { HookForm, HookFormField, selectProps } from "@/components/ui/hook-form";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

const roles = [
  { value: "viewer", label: "Can view" },
  { value: "editor", label: "Can edit" },
] as const;

const schema = z.object({
  people: z
    .array(
      z.object({
        email: z.email("Enter an email address."),
        role: z.enum(["viewer", "editor"]),
      }),
    )
    .superRefine((people, context) => {
      people.forEach(({ email }, index) => {
        if (email && people.findIndex((person) => person.email === email) < index) {
          context.addIssue({
            code: "custom",
            path: [index, "email"],
            message: "This person is already on the list.",
          });
        }
      });
    }),
});

export default function RowsExample() {
  const [invited, setInvited] = useState(0);
  const addButton = useRef<HTMLButtonElement>(null);
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { people: [{ email: "", role: "viewer" }] },
  });
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "people" });

  return (
    <HookForm
      form={form}
      onSubmit={({ people }) => setInvited(people.length)}
      className="w-full max-w-xl"
    >
      {fields.map((row, index) => (
        <fieldset key={row.id} className="flex flex-wrap items-start gap-3">
          <legend className="sr-only">Person {index + 1}</legend>
          <HookFormField
            control={form.control}
            name={`people.${index}.email`}
            label="Email"
            className="min-w-48 flex-1"
          >
            {(field) => <Input {...field} type="email" />}
          </HookFormField>
          <HookFormField
            control={form.control}
            name={`people.${index}.role`}
            label="Access"
            className="w-36"
          >
            {(field) => <Select {...selectProps(field)} items={roles} />}
          </HookFormField>
          {fields.length > 1 && (
            <Button
              variant="ghost"
              // Lines up with the controls beside it, below their labels.
              className="mt-6.5"
              aria-label={`Remove person ${index + 1}`}
              onClick={() => {
                remove(index);
                // The button that had focus is gone, so move it somewhere useful.
                addButton.current?.focus();
              }}
            >
              Remove
            </Button>
          )}
        </fieldset>
      ))}
      <FormActions>
        <Button
          ref={addButton}
          variant="secondary"
          onClick={() => append({ email: "", role: "viewer" })}
        >
          Add person
        </Button>
        <FormSubmit>Send invites</FormSubmit>
        <output>{invited > 0 && `Invites sent: ${invited}.`}</output>
      </FormActions>
    </HookForm>
  );
}
