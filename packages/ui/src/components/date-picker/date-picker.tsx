import {
  type ComponentProps,
  type FocusEvent,
  type ReactElement,
  type Ref,
  useRef,
  useState,
} from "react";
import { Field as BaseField } from "@base-ui/react/field";

import { cn } from "../../lib/cn";
import { controlBox } from "../../lib/control-box";
import { formatDate, parseDate, toDate, toText } from "../../lib/dates";
import { useControlled } from "../../lib/use-controlled";
import { useLocale } from "../../lib/use-locale";
import { IconButton } from "../button/button";
import { Calendar, type CalendarLabels, type CalendarProps } from "../calendar/calendar";
import { Icon } from "../icon/icon";
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover";

export interface DatePickerLabels extends CalendarLabels {
  /** The name of the button and of the calendar it opens. */
  open?: string;
  /** Shown by a Field when the text isn't a date. Gets an example in the right form. */
  invalid?: (example: string) => string;
  /** Shown by a Field when the date is one people can't pick. */
  unavailable?: string;
}

export interface DatePickerProps extends Pick<
  CalendarProps,
  "min" | "max" | "isDateDisabled" | "defaultMonth" | "monthSelect" | "weekStartsOn" | "locale"
> {
  /** The date as text, such as "2027-01-31". Null while it's empty. */
  value?: string | null;
  defaultValue?: string | null;
  /** Called when a date is picked or typed, and with null when the box is emptied. */
  onValueChange?: (value: string | null) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  /** The name the date is submitted under in a form, in the form "2027-01-31". */
  name?: string;
  id?: string;
  labels?: DatePickerLabels;
  className?: string;
  ref?: Ref<HTMLInputElement>;
  /** Needed only outside a Field with a label. */
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

const noChange = () => {};

/** A date people can type, or pick from a Calendar. Put it in a Field to give it a label. */
export function DatePicker({
  value,
  defaultValue = null,
  onValueChange,
  onBlur,
  min,
  max,
  isDateDisabled,
  defaultMonth,
  monthSelect,
  weekStartsOn,
  locale: givenLocale,
  placeholder,
  disabled,
  required,
  name,
  id,
  labels: {
    open: openLabel = "Pick a date",
    invalid = (example: string) => `Enter a date, such as ${example}.`,
    unavailable = "This date isn't available. Pick another one.",
    ...calendarLabels
  } = {},
  className,
  ref,
  ...props
}: DatePickerProps): ReactElement {
  const locale = useLocale(givenLocale);
  const [picked, pick] = useControlled(value, defaultValue, onValueChange);
  // What someone is typing, until it's read as a date. It belongs to the value it was typed over,
  // so it disappears when the app sets another one.
  const [draft, setDraft] = useState<{ text: string; over: string | null }>();
  const [problem, setProblem] = useState("");
  const [open, setOpen] = useState(false);
  const form = useRef<HTMLInputElement>(null);

  const date = toDate(picked);
  const typed = draft?.over === picked ? draft.text : undefined;
  const text = typed ?? (date ? formatDate(date, locale) : "");
  const message = typed ? problem : "";

  const canPick = (next: string) =>
    (min === undefined || next >= min) &&
    (max === undefined || next <= max) &&
    !isDateDisabled?.(next);

  const choose = (next: string | null, rest = "", nextProblem = "") => {
    setDraft(rest ? { text: rest, over: next } : undefined);
    setProblem(nextProblem);
    // Set right away, because the Field checks it before the next render.
    form.current?.setCustomValidity(nextProblem);
    pick(next);
  };

  const type = (next: string) => {
    // A date with a full year is done, so a Field's message goes away while the person types.
    const parsed = /\d{4}/.test(next) ? parseDate(next, locale) : undefined;
    const done = parsed && toText(parsed);
    if (done && canPick(done)) choose(done, next);
    else setDraft({ text: next, over: picked });
    setProblem("");
  };

  const read = () => {
    if (typed === undefined) return;
    const rest = typed.trim();
    const parsed = parseDate(rest, locale);
    const next = parsed && toText(parsed);
    if (!rest) choose(null);
    else if (!next) choose(null, rest, invalid(formatDate(new Date(), locale)));
    else if (canPick(next)) choose(next);
    else choose(null, rest, unavailable);
  };

  return (
    <BaseField.Control
      // The Field works with the value, and people with the text, so there is a box for each.
      value={picked ?? ""}
      {...{ disabled, id, name }}
      render={({ ref: fieldRef, onBlur: onFieldBlur, ...field }, state) => (
        <div className={cn("relative w-full", className)}>
          <input
            {...field}
            {...props}
            name={undefined}
            ref={ref}
            type="text"
            autoComplete="off"
            placeholder={placeholder}
            aria-required={required}
            {...(message && { "aria-invalid": true, "data-invalid": "" })}
            value={text}
            onChange={(event) => type(event.target.value)}
            onBlur={(event) => {
              read();
              onFieldBlur?.({ ...event, currentTarget: form.current ?? event.currentTarget });
              onBlur?.(event);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") read();
              if (event.key === "ArrowDown" && event.altKey) {
                event.preventDefault();
                setOpen(true);
              }
            }}
            className={cn(controlBox, "h-10 pr-10 placeholder:text-muted-foreground")}
          />
          <input
            ref={(element) => {
              form.current = element;
              if (typeof fieldRef === "function") return fieldRef(element);
              if (fieldRef) fieldRef.current = element;
            }}
            name={(field as ComponentProps<"input">).name}
            value={picked ?? ""}
            onChange={noChange}
            required={required}
            disabled={state.disabled}
            tabIndex={-1}
            aria-hidden="true"
            // A Form moves focus here when the date is wrong.
            onFocus={(event) => event.currentTarget.parentElement?.querySelector("input")?.focus()}
            className="pointer-events-none absolute bottom-0 left-0 size-px opacity-0"
          />
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              disabled={state.disabled}
              render={
                <IconButton
                  variant="ghost"
                  size="sm"
                  aria-label={openLabel}
                  className="absolute inset-y-0 right-1 my-auto text-muted-foreground"
                >
                  <Icon name="calendar" className="size-4" />
                </IconButton>
              }
            />
            <PopoverContent align="end" aria-label={openLabel} className="w-auto p-3">
              <Calendar
                {...{ autoFocus: true }}
                value={picked}
                onValueChange={(next) => {
                  choose(next);
                  setOpen(false);
                }}
                {...{ min, max, isDateDisabled, defaultMonth, monthSelect, weekStartsOn, locale }}
                labels={calendarLabels}
              />
            </PopoverContent>
          </Popover>
        </div>
      )}
    />
  );
}
