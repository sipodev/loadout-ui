import { useActionState } from "react";
import { expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";

import { expectAccessible } from "../../../test/accessibility";
import { applyLook, looks } from "../../../test/themes";
import { Checkbox } from "../checkbox/checkbox";
import { Field } from "../field/field";
import { Input } from "../input/input";
import { Select } from "../select/select";
import { Textarea } from "../textarea/textarea";
import { Form, FormActions, type FormErrors, type FormProps, FormSubmit } from "./form";

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => (resolve = done));
  return { promise, resolve };
}

const topics = [
  { value: "billing", label: "Billing" },
  { value: "bug", label: "Something is broken" },
];

function ContactForm(props: FormProps) {
  return (
    <Form {...props}>
      <Field name="email" label="Email">
        <Input type="email" required />
      </Field>
      <Field name="topic" label="Topic">
        <Select items={topics} placeholder="Pick a topic" required />
      </Field>
      <Field name="message" label="Message">
        <Textarea required />
      </Field>
      <Field name="copy">
        <Checkbox>Send me a copy</Checkbox>
      </Field>
      <FormActions>
        <FormSubmit>Send</FormSubmit>
      </FormActions>
    </Form>
  );
}

function NameForm(props: FormProps) {
  return (
    <Form {...props}>
      <Field name="name" label="Name">
        <Input defaultValue="ada" />
      </Field>
      <FormSubmit>Save</FormSubmit>
    </Form>
  );
}

it("submits every kind of control, using only the keyboard", async () => {
  const onFormSubmit = vi.fn();
  const screen = await render(<ContactForm onFormSubmit={onFormSubmit} />);

  await screen.getByRole("textbox", { name: "Email" }).click();
  await userEvent.keyboard("ada@example.com{Tab}{Enter}");
  await expect.element(screen.getByRole("option", { name: "Billing" })).toHaveFocus();
  await userEvent.keyboard("{ArrowDown}{Enter}");
  await expect.element(screen.getByRole("combobox", { name: "Topic" })).toHaveFocus();
  await userEvent.keyboard("{Tab}Hello{Tab} {Tab}{Enter}");

  await expect.poll(() => onFormSubmit.mock.calls).toHaveLength(1);
  expect(onFormSubmit).toHaveBeenCalledWith({
    email: "ada@example.com",
    topic: "bug",
    message: "Hello",
    copy: true,
  });
});

it("shows what is missing, focuses the first problem, and clears it once fixed", async () => {
  const onFormSubmit = vi.fn();
  const screen = await render(<ContactForm onFormSubmit={onFormSubmit} />);
  await screen.getByRole("button", { name: "Send" }).click();

  const email = screen.getByRole("textbox", { name: "Email" });
  await expect.element(email).toHaveFocus();
  for (const control of [
    email,
    screen.getByRole("combobox", { name: "Topic" }),
    screen.getByRole("textbox", { name: "Message" }),
  ]) {
    await expect.element(control).toHaveAttribute("aria-invalid", "true");
    await expect.element(control).toHaveAccessibleDescription(/\w/);
  }
  expect(onFormSubmit).not.toHaveBeenCalled();

  await email.fill("ada@example.com");
  await expect.element(email).not.toHaveAttribute("aria-invalid", "true");
  await expect.element(email).not.toHaveAccessibleDescription();
});

it("runs a field's own check with the other values", async () => {
  const onFormSubmit = vi.fn();
  const screen = await render(
    <Form onFormSubmit={onFormSubmit}>
      <Field name="email" label="Email">
        <Input defaultValue="ada@example.com" />
      </Field>
      <Field
        name="repeat"
        label="Repeat email"
        validate={(value, values) => (value === values.email ? null : "The emails don't match.")}
      >
        <Input defaultValue="ada@example" />
      </Field>
      <FormSubmit>Save</FormSubmit>
    </Form>,
  );
  const repeat = screen.getByRole("textbox", { name: "Repeat email" });
  const save = screen.getByRole("button", { name: "Save" });
  await save.click();
  await expect.element(repeat).toHaveAccessibleDescription("The emails don't match.");
  expect(onFormSubmit).not.toHaveBeenCalled();

  await repeat.fill("ada@example.com");
  await save.click();
  await expect.poll(() => onFormSubmit.mock.calls).toHaveLength(1);
});

it("blocks a second submit while waiting, then shows the returned errors", async () => {
  const { promise, resolve } = deferred<{ name: string }>();
  const onFormSubmit = vi.fn<NonNullable<FormProps["onFormSubmit"]>>(() => promise);
  const screen = await render(<NameForm onFormSubmit={onFormSubmit} />);
  const name = screen.getByRole("textbox", { name: "Name" });
  const save = screen.getByRole("button", { name: "Save" });

  await name.click();
  await userEvent.keyboard("{Enter}{Enter}");
  await expect.element(save).toHaveAttribute("aria-busy", "true");
  await userEvent.keyboard("{Enter}");
  expect(onFormSubmit).toHaveBeenCalledTimes(1);

  await save.click({ force: true });
  resolve({ name: "This name is taken." });
  await expect.element(name).toHaveAccessibleDescription("This name is taken.");
  await expect.element(name).toHaveFocus();
  await expect.element(save).not.toHaveAttribute("aria-busy");

  onFormSubmit.mockResolvedValue(undefined);
  await name.fill("grace");
  await expect.element(name).not.toHaveAccessibleDescription();
  await save.click();
  await expect.poll(() => onFormSubmit.mock.lastCall).toEqual([{ name: "grace" }]);
});

it("works with a form action", async () => {
  const { promise, resolve } = deferred<void>();
  function ActionForm() {
    const [errors, action] = useActionState(
      async (_: FormErrors, data: FormData): Promise<FormErrors> => {
        await promise;
        return { name: `${String(data.get("name"))} is taken.` };
      },
      {},
    );
    return <NameForm action={action} errors={errors} />;
  }
  const screen = await render(<ActionForm />);
  const save = screen.getByRole("button", { name: "Save" });
  await save.click();
  await expect.element(save).toHaveAttribute("aria-busy", "true");
  resolve();
  await expect
    .element(screen.getByRole("textbox", { name: "Name" }))
    .toHaveAccessibleDescription("ada is taken.");
  await expect.element(save).not.toHaveAttribute("aria-busy");
});

it.each(looks)(
  "has no accessibility problems with errors in $theme $palette $mode",
  async (look) => {
    applyLook(look);
    const screen = await render(
      <main className="bg-background p-4 text-foreground">
        <ContactForm onFormSubmit={() => {}} />
      </main>,
    );
    await screen.getByRole("button", { name: "Send" }).click();
    await expect
      .element(screen.getByRole("textbox", { name: "Email" }))
      .toHaveAttribute("aria-invalid", "true");
    await expectAccessible(screen.container);
  },
);
