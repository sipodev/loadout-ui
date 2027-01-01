import { useState } from "react";
import { DatePicker, Field, Form, FormActions, FormSubmit } from "loadoutui";

interface Trip {
  from: string;
  to: string;
}

export default function FormExample() {
  const [trip, setTrip] = useState<Trip>();

  return (
    <Form<Trip> onFormSubmit={setTrip} className="w-full max-w-xs">
      <Field label="From" name="from">
        <DatePicker required />
      </Field>
      <Field
        label="To"
        name="to"
        validate={(to, { from }) =>
          to && String(to) < String(from) ? "Pick a day after the trip starts." : null
        }
      >
        <DatePicker required />
      </Field>
      <FormActions>
        <FormSubmit>Book</FormSubmit>
      </FormActions>
      {trip && (
        <output>
          Booked from {trip.from} to {trip.to}.
        </output>
      )}
    </Form>
  );
}
