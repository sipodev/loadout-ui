import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { FormActions, FormSubmit } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { HookForm, HookFormField, selectProps } from "@/components/ui/hook-form";
import { useForm } from "react-hook-form";
import { z } from "zod";

const tickets = [
  { value: "day", label: "One day" },
  { value: "weekend", label: "Whole weekend" },
] as const;

const personSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  email: z.email("Enter an email address."),
});
const ticketSchema = z.object({
  ticket: z.enum(["day", "weekend"], "Pick a ticket."),
  needs: z.string().max(200, "Keep this under 200 characters."),
});
type Person = z.infer<typeof personSchema>;
type Ticket = z.infer<typeof ticketSchema>;

// Each step is a form of its own, so Next and Enter check only what is on screen.
export default function StepsExample() {
  const [step, setStep] = useState<"person" | "ticket" | "done">("person");
  const [person, setPerson] = useState<Person>({ name: "", email: "" });
  const [ticket, setTicket] = useState<Partial<Ticket>>({ needs: "" });

  if (step === "done") {
    return (
      <output>
        {person.name} is booked. We sent the ticket to {person.email}.
      </output>
    );
  }
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <output className="text-sm text-muted-foreground">
        Step {step === "person" ? 1 : 2} of 2
      </output>
      {step === "person" ? (
        <PersonStep
          defaultValues={person}
          onNext={(values) => {
            setPerson(values);
            setStep("ticket");
          }}
        />
      ) : (
        <TicketStep
          defaultValues={ticket}
          onBack={(values) => {
            setTicket(values);
            setStep("person");
          }}
          onNext={() => setStep("done")}
        />
      )}
    </div>
  );
}

function PersonStep({
  defaultValues,
  onNext,
}: {
  defaultValues: Person;
  onNext: (values: Person) => void;
}) {
  const form = useForm({ resolver: zodResolver(personSchema), defaultValues });
  return (
    <HookForm form={form} onSubmit={onNext} aria-label="Your details">
      <HookFormField control={form.control} name="name" label="Name">
        {(field) => <Input {...field} autoComplete="name" />}
      </HookFormField>
      <HookFormField control={form.control} name="email" label="Email">
        {(field) => <Input {...field} type="email" autoComplete="email" />}
      </HookFormField>
      <FormActions>
        <FormSubmit>Next</FormSubmit>
      </FormActions>
    </HookForm>
  );
}

function TicketStep({
  defaultValues,
  onBack,
  onNext,
}: {
  defaultValues: Partial<Ticket>;
  onBack: (values: Partial<Ticket>) => void;
  onNext: (values: Ticket) => void;
}) {
  const form = useForm<Ticket>({ resolver: zodResolver(ticketSchema), defaultValues });
  return (
    <HookForm form={form} onSubmit={onNext} aria-label="Your ticket">
      <HookFormField control={form.control} name="ticket" label="Ticket">
        {(field) => <Select {...selectProps(field)} items={tickets} placeholder="Pick a ticket" />}
      </HookFormField>
      <HookFormField
        control={form.control}
        name="needs"
        label="Anything we should know?"
        description="Optional. For example food or access needs."
      >
        {(field) => <Textarea {...field} />}
      </HookFormField>
      <FormActions>
        <Button variant="secondary" onClick={() => onBack(form.getValues())}>
          Back
        </Button>
        <FormSubmit>Book ticket</FormSubmit>
      </FormActions>
    </HookForm>
  );
}
