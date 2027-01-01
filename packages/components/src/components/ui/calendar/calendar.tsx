import { type ReactElement, useMemo, useState } from "react";
import { DayPicker, type Matcher } from "@daypicker/react";

import { cn } from "../../../lib/utils";
import { toDate, toText } from "../../../lib/dates";
import { useControlled } from "../../../hooks/use-controlled";
import { useLocale } from "../../../hooks/use-locale";
import { Icon } from "../icon";

/** Words in another language. Names of months and days come from `locale`. */
export interface CalendarLabels {
  previousMonth?: string;
  nextMonth?: string;
  /** Read before today's date. */
  today?: string;
  /** The names of the two lists of `monthSelect`. */
  month?: string;
  year?: string;
}

export interface CalendarProps {
  /** The picked date as text, such as "2027-01-31". Null when nothing is picked. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  /** The first date people can pick, such as "2027-01-01". */
  min?: string | undefined;
  /** The last date people can pick. */
  max?: string | undefined;
  /** Return true for dates people can't pick, such as weekends. */
  isDateDisabled?: ((date: string) => boolean) | undefined;
  /** The month that shows first, as any date in it. Defaults to the month of the value, or today. */
  defaultMonth?: string | undefined;
  /** Lets people jump to a month and a year, for dates far away. */
  monthSelect?: boolean | undefined;
  /** 0 for Sunday, 1 for Monday. Defaults to 1. */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | undefined;
  /** The language of the months and days, such as "de". Defaults to the page's `lang`. */
  locale?: string | undefined;
  labels?: CalendarLabels;
  /** Moves focus to the picked date, or today, when it appears. */
  autoFocus?: boolean;
  className?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

const arrow =
  "inline-flex size-9 cursor-pointer items-center justify-center rounded-theme-sm focus-ring hover:bg-muted aria-disabled:cursor-not-allowed aria-disabled:opacity-40";

const classNames = {
  root: "w-fit font-body text-base",
  months: "",
  month: "grid grid-cols-[auto_1fr_auto] items-center gap-y-2",
  button_previous: arrow,
  button_next: arrow,
  month_caption: "flex justify-center",
  caption_label: "inline-flex items-center gap-1 font-medium",
  dropdowns: "flex gap-1",
  // The real select is on top, and invisible. The text under it shows what is picked.
  dropdown_root:
    "relative inline-flex h-9 items-center rounded-theme-sm px-2 outline-offset-(--ui-ring-offset) outline-ring has-focus-visible:outline-(length:--ui-ring-width) hover:bg-muted",
  dropdown: "absolute inset-0 w-full cursor-pointer bg-surface text-surface-foreground opacity-0",
  month_grid: "col-span-3 border-collapse",
  weekday: "h-8 w-9 text-center text-xs font-normal text-muted-foreground",
  day: "group/day p-0 text-center",
  day_button: cn(
    "inline-flex size-9 cursor-pointer items-center justify-center rounded-theme-sm border-theme border-solid border-transparent text-sm tabular-nums focus-ring hover:bg-muted",
    "group-data-outside/day:text-muted-foreground",
    "group-data-today/day:border-input group-data-today/day:font-semibold",
    "group-data-selected/day:border-control-border group-data-selected/day:bg-primary group-data-selected/day:text-primary-foreground group-data-selected/day:hover:bg-primary-hover",
    "disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent",
  ),
};

const turns = { left: "rotate-90", right: "-rotate-90", up: "rotate-180", down: "" };

const components = {
  Chevron: ({ orientation = "down" }: { orientation?: keyof typeof turns }) => (
    <Icon name="chevronDown" className={cn("size-4", turns[orientation])} />
  ),
};

/** A month of days to pick one from. For a date in a form, use a DatePicker. */
export function Calendar({
  value,
  defaultValue = null,
  onValueChange,
  min,
  max,
  isDateDisabled,
  defaultMonth,
  monthSelect = false,
  weekStartsOn = 1,
  locale: givenLocale,
  labels: {
    previousMonth = "Previous month",
    nextMonth = "Next month",
    today = "Today",
    month = "Month",
    year = "Year",
  } = {},
  autoFocus = false,
  className,
  ...props
}: CalendarProps): ReactElement {
  const locale = useLocale(givenLocale);
  const [picked, pick] = useControlled<string | null>(value, defaultValue, (next) => {
    if (next !== null) onValueChange?.(next);
  });
  const names = useMemo(() => {
    const format = (options: Intl.DateTimeFormatOptions) => {
      const formatter = new Intl.DateTimeFormat(locale, options);
      return (date: Date) => formatter.format(date);
    };
    return {
      caption: format({ month: "long", year: "numeric" }),
      month: format({ month: "short" }),
      weekday: format({ weekday: "short" }),
      longWeekday: format({ weekday: "long" }),
      day: format({ dateStyle: "full" }),
    };
  }, [locale]);

  // The list of years needs an end.
  const [farAhead] = useState(() => new Date(new Date().getFullYear() + 10, 11));

  const selected = toDate(picked);
  const first = toDate(min);
  const last = toDate(max);
  const shownFirst = selected ?? toDate(defaultMonth);
  const end = last ?? (monthSelect ? farAhead : undefined);
  const disabled: Matcher[] = [
    ...(first ? [{ before: first }] : []),
    ...(last ? [{ after: last }] : []),
    ...(isDateDisabled ? [(date: Date) => isDateDisabled(toText(date))] : []),
  ];

  return (
    <DayPicker
      {...props}
      mode="single"
      required
      selected={selected}
      onSelect={(date) => pick(toText(date))}
      {...(shownFirst && { defaultMonth: shownFirst })}
      startMonth={first}
      {...(end && { endMonth: end })}
      disabled={disabled}
      {...{ autoFocus }}
      weekStartsOn={weekStartsOn}
      captionLayout={monthSelect ? "dropdown" : "label"}
      navLayout="around"
      // Always six weeks, so nothing under it moves from month to month.
      showOutsideDays
      fixedWeeks
      lang={locale}
      formatters={{
        formatCaption: names.caption,
        formatMonthDropdown: names.month,
        formatWeekdayName: names.weekday,
      }}
      labels={{
        labelPrevious: () => previousMonth,
        labelNext: () => nextMonth,
        labelGrid: names.caption,
        labelWeekday: names.longWeekday,
        labelDayButton: (date, modifiers) =>
          modifiers.today ? `${today}, ${names.day(date)}` : names.day(date),
        labelMonthDropdown: () => month,
        labelYearDropdown: () => year,
      }}
      components={components}
      classNames={classNames}
      className={className ?? ""}
    />
  );
}
