import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function FormExample() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Website redesign");

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="secondary" />}>Rename project</DialogTrigger>
        <DialogContent>
          <DialogTitle>Rename project</DialogTitle>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setName(String(new FormData(event.currentTarget).get("name")));
              setOpen(false);
            }}
          >
            <Field label="Name" className="mt-4">
              <Input name="name" defaultValue={name} required />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
              <Button type="submit">Save name</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <p>{name}</p>
    </>
  );
}
