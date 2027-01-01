import { useState } from "react";
import { Field } from "@/components/ui/field";
import { Form, FormActions, FormSubmit } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

export default function ServerErrorExample() {
  const [saved, setSaved] = useState<string>();

  async function save({ project }: { project: string }) {
    setSaved(undefined);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (project === "Website redesign") {
      return { project: "You already have a project with this name." };
    }
    setSaved(project);
  }

  return (
    <Form onFormSubmit={save} className="w-full max-w-md">
      <Field name="project" label="Project name">
        <Input defaultValue="Website redesign" required />
      </Field>
      <FormActions>
        <FormSubmit>Create project</FormSubmit>
        <output>{saved && `Created ${saved}.`}</output>
      </FormActions>
    </Form>
  );
}
