import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { z } from "zod";

import { expectAccessible } from "../../../test/accessibility";
import { applyLook, looks } from "../../../test/themes";
import { Button } from "../button/button";
import { Checkbox } from "../checkbox/checkbox";
import { Combobox } from "../combobox/combobox";
import { DatePicker } from "../date-picker/date-picker";
import { FormSubmit } from "../form/form";
import { Input } from "../input/input";
import { RadioGroup } from "../radio-group/radio-group";
import { Select } from "../select/select";
import { Switch } from "../switch/switch";
import { Textarea } from "../textarea/textarea";
import {
  checkboxProps,
  comboboxProps,
  datePickerProps,
  radioGroupProps,
  selectProps,
  switchProps,
} from "./control-props";
import { HookForm, HookFormField } from "./hook-form";

const plans = [
  { value: "free", label: "Free" },
  { value: "team", label: "Team" },
] as const;

const schema = z.object({
  name: z.string().trim().min(1, "Enter a name."),
  plan: z.enum(["free", "team"], "Pick a plan."),
  notes: z.string().min(3, "Write at least 3 characters."),
  terms: z.literal(true, "Accept the terms."),
});
type Values = z.infer<typeof schema>;

function ProjectForm({
  onSubmit,
  takenName,
}: {
  onSubmit: (values: Values) => unknown;
  takenName?: string;
}) {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: "", notes: "" },
  });
  return (
    <HookForm
      form={form}
      onSubmit={async (values) => {
        await onSubmit(values);
        if (values.name === takenName) {
          form.setError("name", { message: "This name is taken." }, { shouldFocus: true });
        }
      }}
    >
      <HookFormField control={form.control} name="name" label="Name" description="Shown to all.">
        {(field) => <Input {...field} />}
      </HookFormField>
      <HookFormField control={form.control} name="plan" label="Plan">
        {(field) => <Select {...selectProps(field)} items={plans} />}
      </HookFormField>
      <HookFormField control={form.control} name="notes" label="Notes">
        {(field) => <Textarea {...field} />}
      </HookFormField>
      <HookFormField control={form.control} name="terms">
        {(field) => <Checkbox {...checkboxProps(field)}>I accept the terms</Checkbox>}
      </HookFormField>
      <FormSubmit>Create</FormSubmit>
    </HookForm>
  );
}

it("shows the schema's messages and focuses the first problem", async () => {
  const onSubmit = vi.fn();
  const screen = await render(<ProjectForm onSubmit={onSubmit} />);
  await screen.getByRole("button", { name: "Create" }).click();

  const name = screen.getByRole("textbox", { name: "Name" });
  await expect.element(name).toHaveFocus();
  await expect.element(name).toHaveAccessibleDescription("Shown to all. Enter a name.");
  await expect
    .element(screen.getByRole("combobox", { name: "Plan" }))
    .toHaveAccessibleDescription("Pick a plan.");
  await expect
    .element(screen.getByRole("textbox", { name: "Notes" }))
    .toHaveAccessibleDescription("Write at least 3 characters.");
  await expect
    .element(screen.getByRole("checkbox"))
    .toHaveAccessibleDescription("Accept the terms.");
  expect(onSubmit).not.toHaveBeenCalled();

  await name.fill("Website");
  await expect.element(name).toHaveAccessibleDescription("Shown to all.");
  await expect.element(name).not.toHaveAttribute("aria-invalid", "true");
});

it("focuses a select or checkbox when that is the first problem", async () => {
  const screen = await render(<ProjectForm onSubmit={() => {}} />);
  const create = screen.getByRole("button", { name: "Create" });
  await screen.getByRole("textbox", { name: "Name" }).fill("Website");
  await create.click();
  const plan = screen.getByRole("combobox", { name: "Plan" });
  await expect.element(plan).toHaveFocus();

  await plan.click();
  await screen.getByRole("option", { name: "Team" }).click();
  await screen.getByRole("textbox", { name: "Notes" }).fill("Hello");
  await create.click();
  await expect.element(screen.getByRole("checkbox")).toHaveFocus();
});

it("submits once with checked values, then shows an error from the server", async () => {
  let finish!: () => void;
  const onSubmit = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)));
  const screen = await render(<ProjectForm onSubmit={onSubmit} takenName="Website" />);
  const name = screen.getByRole("textbox", { name: "Name" });
  const create = screen.getByRole("button", { name: "Create" });

  await screen.getByRole("combobox", { name: "Plan" }).click();
  await screen.getByRole("option", { name: "Team" }).click();
  await screen.getByRole("textbox", { name: "Notes" }).fill("Hello");
  await screen.getByText("I accept the terms").click();
  await name.fill(" Website ");
  await userEvent.keyboard("{Enter}{Enter}");
  await expect.element(create).toHaveAttribute("aria-busy", "true");
  await userEvent.keyboard("{Enter}");
  expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
    name: "Website",
    plan: "team",
    notes: "Hello",
    terms: true,
  });

  finish();
  await expect.element(name).toHaveAccessibleDescription("Shown to all. This name is taken.");
  await expect.element(name).toHaveFocus();
  await expect.element(create).not.toHaveAttribute("aria-busy");
});

it("connects a radio group and a switch", async () => {
  const onSubmit = vi.fn();
  function PlanForm() {
    const form = useForm({
      resolver: zodResolver(
        z.object({ plan: z.string().min(1, "Pick a plan."), reminders: z.boolean() }),
      ),
      defaultValues: { plan: "", reminders: false },
    });
    const { control } = form;
    return (
      <HookForm form={form} onSubmit={(values) => onSubmit(values)}>
        <HookFormField control={control} name="plan" label="Plan">
          {(field) => <RadioGroup {...radioGroupProps(field)} items={plans} />}
        </HookFormField>
        <HookFormField control={control} name="reminders">
          {(field) => <Switch {...switchProps(field)}>Reminders</Switch>}
        </HookFormField>
        <FormSubmit>Save</FormSubmit>
      </HookForm>
    );
  }
  const screen = await render(<PlanForm />);
  const save = screen.getByRole("button", { name: "Save" });
  await save.click();
  await expect
    .element(screen.getByRole("radiogroup", { name: "Plan" }))
    .toHaveAccessibleDescription("Pick a plan.");
  await expect.element(screen.getByRole("radio", { name: "Free" })).toHaveFocus();

  await screen.getByText("Team").click();
  await screen.getByText("Reminders").click();
  await save.click();
  await expect.poll(() => onSubmit.mock.lastCall).toEqual([{ plan: "team", reminders: true }]);
});

function DisabledForm() {
  const { control, ...form } = useForm({
    disabled: true,
    defaultValues: { plan: "free", terms: true },
  });
  return (
    <HookForm form={{ control, ...form }} onSubmit={() => {}}>
      <HookFormField control={control} name="plan" label="Plan">
        {(field) => <Select {...selectProps(field)} items={plans} />}
      </HookFormField>
      <HookFormField control={control} name="terms">
        {(field) => <Checkbox {...checkboxProps(field)}>Terms</Checkbox>}
      </HookFormField>
    </HookForm>
  );
}

it("disables every kind of control with the form", async () => {
  const screen = await render(<DisabledForm />);
  await expect.element(screen.getByRole("combobox")).toBeDisabled();
  await expect.element(screen.getByRole("checkbox")).toBeDisabled();
});

it("supports rows that are added and removed", async () => {
  const onSubmit = vi.fn();
  function GuestsForm() {
    const form = useForm({ defaultValues: { guests: [{ name: "Ada" }] } });
    const { fields, append, remove } = useFieldArray({ control: form.control, name: "guests" });
    return (
      <HookForm form={form} onSubmit={(values) => onSubmit(values)}>
        {fields.map((row, index) => (
          <div key={row.id}>
            <HookFormField
              control={form.control}
              name={`guests.${index}.name`}
              label={`Guest ${index + 1}`}
            >
              {(field) => <Input {...field} />}
            </HookFormField>
            <Button onClick={() => remove(index)}>Remove {index + 1}</Button>
          </div>
        ))}
        <Button onClick={() => append({ name: "" })}>Add</Button>
        <FormSubmit>Save</FormSubmit>
      </HookForm>
    );
  }
  const screen = await render(<GuestsForm />);
  await screen.getByRole("button", { name: "Add" }).click();
  const second = screen.getByRole("textbox", { name: "Guest 2" });
  await expect.element(second).toHaveFocus();
  await second.fill("Grace");
  await screen.getByRole("button", { name: "Remove 1" }).click();
  await expect.element(screen.getByRole("textbox", { name: "Guest 1" })).toHaveValue("Grace");
  await screen.getByRole("button", { name: "Save" }).click();
  await expect.poll(() => onSubmit.mock.lastCall).toEqual([{ guests: [{ name: "Grace" }] }]);
});

it.each(looks)(
  "has no accessibility problems with errors in $theme $palette $mode",
  async (look) => {
    applyLook(look);
    const screen = await render(
      <main className="bg-background p-4 text-foreground">
        <ProjectForm onSubmit={() => {}} />
      </main>,
    );
    await screen.getByRole("button", { name: "Create" }).click();
    await expect.element(screen.getByRole("textbox", { name: "Name" })).toHaveFocus();
    await expectAccessible(screen.container);
  },
);

const tripSchema = z.object({
  city: z.string("Pick a city.").min(1, "Pick a city."),
  day: z.iso.date("Enter a day."),
});

function TripForm({ onSubmit }: { onSubmit: (values: z.infer<typeof tripSchema>) => void }) {
  const form = useForm({
    resolver: zodResolver(tripSchema),
    defaultValues: { city: "", day: "" },
  });
  return (
    <HookForm form={form} onSubmit={onSubmit}>
      <HookFormField control={form.control} name="city" label="City">
        {(field) => <Combobox {...comboboxProps(field)} items={[{ value: "os", label: "Oslo" }]} />}
      </HookFormField>
      <HookFormField control={form.control} name="day" label="Day">
        {(field) => <DatePicker {...datePickerProps(field)} locale="en" />}
      </HookFormField>
      <FormSubmit>Book</FormSubmit>
    </HookForm>
  );
}

it("connects a Combobox and a DatePicker", async () => {
  const onSubmit = vi.fn();
  const screen = await render(<TripForm onSubmit={onSubmit} />);
  const save = screen.getByRole("button", { name: "Book" });
  await save.click();
  await expect.element(screen.getByText("Pick a city.")).toBeVisible();
  await expect.element(screen.getByText("Enter a day.")).toBeVisible();
  const city = screen.getByRole("combobox", { name: "City" });
  await expect.element(city).toHaveFocus();

  await city.fill("os");
  await screen.getByRole("option", { name: "Oslo" }).click();
  await screen.getByRole("textbox", { name: "Day" }).fill("Jan 31, 2027");
  await save.click();
  await vi.waitFor(() => expect(onSubmit).toHaveBeenCalledOnce());
  expect(onSubmit.mock.lastCall?.[0]).toEqual({ city: "os", day: "2027-01-31" });
});
