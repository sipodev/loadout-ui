import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function FormExample() {
  return (
    <Card className="w-full max-w-sm">
      <form onSubmit={(event) => event.preventDefault()}>
        <CardHeader>
          <CardTitle>Create a project</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Field label="Name" error="A project with this name already exists.">
            <Input defaultValue="Website redesign" />
          </Field>
          <Field label="Description" description="Optional.">
            <Textarea />
          </Field>
        </CardContent>
        <CardFooter>
          <Button type="submit">Create project</Button>
        </CardFooter>
      </form>
    </Card>
  );
}
