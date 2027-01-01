import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Form, FormActions, FormSubmit } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const topics = [
  { value: "billing", label: "Billing" },
  { value: "bug", label: "Something is broken" },
  { value: "other", label: "Something else" },
];

interface Message {
  email: string;
  topic: string;
  message: string;
  copy: boolean;
}

export default function BasicExample() {
  const [sentTo, setSentTo] = useState<string>();

  async function send(values: Message) {
    // Send the values to your server here.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSentTo(values.email);
  }

  return (
    <Form onFormSubmit={send} className="w-full max-w-md">
      <Field name="email" label="Email">
        <Input type="email" autoComplete="email" required />
      </Field>
      <Field name="topic" label="Topic">
        <Select items={topics} placeholder="Pick a topic" required />
      </Field>
      <Field name="message" label="Message" description="Tell us what you expected to happen.">
        <Textarea rows={4} required />
      </Field>
      <Field name="copy">
        <Checkbox>Send me a copy</Checkbox>
      </Field>
      <FormActions>
        <FormSubmit>Send message</FormSubmit>
        <output>{sentTo && `Sent. We'll reply to ${sentTo}.`}</output>
      </FormActions>
    </Form>
  );
}
