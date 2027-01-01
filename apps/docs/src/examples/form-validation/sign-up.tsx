import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Checkbox } from "@/components/ui/checkbox";
import { FormActions, FormSubmit } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { checkboxProps, HookForm, HookFormField } from "@/components/ui/hook-form";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z
  .object({
    username: z
      .string()
      .min(3, "Use at least 3 characters.")
      .regex(/^[a-z0-9-]*$/, "Use only small letters, numbers and hyphens."),
    email: z.email("Enter an email address, such as ada@example.com."),
    password: z
      .string()
      .min(10, "Use at least 10 characters.")
      .regex(/\d/, "Add at least one number."),
    repeatPassword: z.string(),
    terms: z.boolean().refine((accepted) => accepted, "Accept the terms to continue."),
  })
  .refine((values) => values.password === values.repeatPassword, {
    path: ["repeatPassword"],
    message: "The passwords don't match.",
    // Checks this even while other fields still have problems.
    when: () => true,
  });

export default function SignUpExample() {
  const [created, setCreated] = useState<string>();
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { username: "", email: "", password: "", repeatPassword: "", terms: false },
  });
  const { control } = form;

  async function signUp({ username }: z.infer<typeof schema>) {
    setCreated(undefined);
    // Your server has the last word, for example on whether a name is free.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (username === "ada") {
      form.setError("username", { message: "This name is taken." }, { shouldFocus: true });
      return;
    }
    setCreated(username);
  }

  return (
    <HookForm form={form} onSubmit={signUp} className="w-full max-w-md">
      <HookFormField
        control={control}
        name="username"
        label="Username"
        description="Small letters, numbers and hyphens. Try “ada” to see a name that is taken."
      >
        {(field) => <Input {...field} autoComplete="username" />}
      </HookFormField>
      <HookFormField control={control} name="email" label="Email">
        {(field) => <Input {...field} type="email" autoComplete="email" />}
      </HookFormField>
      <HookFormField
        control={control}
        name="password"
        label="Password"
        description="At least 10 characters, with a number."
      >
        {(field) => <Input {...field} type="password" autoComplete="new-password" />}
      </HookFormField>
      <HookFormField control={control} name="repeatPassword" label="Repeat password">
        {(field) => <Input {...field} type="password" autoComplete="new-password" />}
      </HookFormField>
      <HookFormField control={control} name="terms">
        {(field) => <Checkbox {...checkboxProps(field)}>I accept the terms</Checkbox>}
      </HookFormField>
      <FormActions>
        <FormSubmit>Create account</FormSubmit>
        <output>{created && `Welcome, ${created}.`}</output>
      </FormActions>
    </HookForm>
  );
}
