import { useState } from "react";

import { type Gear, slots } from "@/lib/gear";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Form, FormSubmit } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

/** What the form gives. A number field gives text. */
type NewGear = Omit<Gear, "id" | "weight"> & { weight: string };

/** A button that opens a dialog with a form. The form shows what is missing. */
export function ItemDialog({ onAdd }: { onAdd: (gear: Gear) => void }) {
  const [open, setOpen] = useState(false);

  function submit({ weight, ...values }: NewGear) {
    onAdd({ ...values, id: crypto.randomUUID(), weight: Number(weight) });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>Add gear</DialogTrigger>
      <DialogContent>
        <DialogTitle>Add gear</DialogTitle>
        <DialogDescription>It goes straight into your inventory.</DialogDescription>
        <Form onFormSubmit={submit} className="mt-4">
          <Field label="Name" name="name">
            <Input required />
          </Field>
          <Field label="Slot" name="slot">
            <Select items={slots} defaultValue="weapon" />
          </Field>
          <Field label="Weight in kg" name="weight">
            <Input type="number" min="0" step="0.1" required />
          </Field>
          <Field label="Notes" name="notes">
            <Textarea />
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
            <FormSubmit>Add</FormSubmit>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
