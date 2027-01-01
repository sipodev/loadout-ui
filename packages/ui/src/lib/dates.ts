/*
 * A date without a time is text such as "2027-01-31", like the value of a native date input. A Date
 * object is a moment, so it can turn into the day before in another time zone.
 */

const two = (value: number) => String(value).padStart(2, "0");

export const toText = (date: Date) =>
  `${String(date.getFullYear()).padStart(4, "0")}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;

/** The start of a day here, or nothing if there is no such day. */
function dayOf(year: number, month: number, day: number): Date | undefined {
  const date = new Date(2000, 0, 1);
  // Not with the constructor, which takes the year 27 for 1927.
  date.setFullYear(year, month - 1, day);
  return date.getMonth() === month - 1 && date.getDate() === day ? date : undefined;
}

export function toDate(text: string | null | undefined): Date | undefined {
  const [, year, month, day] = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text ?? "") ?? [];
  return dayOf(Number(year), Number(month), Number(day));
}

/** A date people can't misread, because the month is a word: Jan 31, 2027. */
export const formatDate = (date: Date, locale: string) =>
  new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }).format(date);

const bare = (text: string) => text.toLocaleLowerCase().replaceAll(".", "");

/** The month a word stands for, in this language or in English. Three letters are enough. */
function monthOf(word: string, locale: string): number | undefined {
  const wanted = bare(word);
  for (const language of [locale, "en"]) {
    for (const style of ["long", "short"] as const) {
      // With a day beside it, because some languages then write the month in another form.
      for (const withDay of [true, false]) {
        const format = new Intl.DateTimeFormat(language, {
          month: style,
          ...(withDay && { day: "numeric" }),
        });
        for (let month = 1; month <= 12; month += 1) {
          const parts = format.formatToParts(new Date(2000, month - 1, 1));
          const name = bare(parts.find(({ type }) => type === "month")?.value ?? "");
          if (name === wanted || (wanted.length >= 3 && name.startsWith(wanted))) return month;
        }
      }
    }
  }
  return undefined;
}

/** Whether this language writes the month before the day: 1/31/2027. */
function isMonthFirst(locale: string): boolean {
  const parts = new Intl.DateTimeFormat(locale).formatToParts(new Date(2000, 0, 31));
  const order = parts.map(({ type }) => type);
  return order.indexOf("month") < order.indexOf("day");
}

/** Reads a date the way people type one: 31.1.2027, 1/31/27, Jan 31, 2027 or 2027-01-31. */
export function parseDate(text: string, locale: string): Date | undefined {
  const numbers = (text.match(/\d+/g) ?? []).map(Number);
  const words = text.match(/\p{L}[\p{L}\p{M}.]*/gu) ?? [];
  const digits = text.match(/\d+/g) ?? [];
  const yearIn = (index: number) => {
    const { length = 0 } = digits[index] ?? "";
    // One or three digits is a year someone is still typing.
    if (length !== 2 && length !== 4) return Number.NaN;
    return Number(digits[index]) + (length === 2 ? 2000 : 0);
  };

  const month = words.map((word) => monthOf(word, locale)).find((found) => found !== undefined);
  if (month !== undefined) {
    if (numbers.length !== 2) return undefined;
    const isYearFirst = digits[0]?.length === 4;
    return dayOf(yearIn(isYearFirst ? 0 : 1), month, numbers[isYearFirst ? 1 : 0] ?? 0);
  }
  if (numbers.length !== 3 || words.some((word) => word.length > 2)) return undefined;

  const [first = 0, second = 0, third = 0] = numbers;
  if (digits[0]?.length === 4) return dayOf(first, second, third);
  return isMonthFirst(locale) ? dayOf(yearIn(2), first, second) : dayOf(yearIn(2), second, first);
}
