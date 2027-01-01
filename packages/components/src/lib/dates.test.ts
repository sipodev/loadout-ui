import { expect, it } from "vitest";

import { formatDate, parseDate, toDate, toText } from "./dates";

const read = (text: string, locale: string) => {
  const date = parseDate(text, locale);
  return date && toText(date);
};

it.each([
  ["31.1.2027", "de"],
  ["31. 1. 27", "sl"],
  ["31/01/2027", "en-GB"],
  ["1/31/2027", "en-US"],
  ["2027-01-31", "en-US"],
  ["2027/1/31", "de"],
  ["Jan 31, 2027", "en-US"],
  ["31 january 2027", "en-US"],
  ["31. Jan", "de"],
  ["31. Januar 2027", "de"],
  ["January 31st, 2027", "en-US"],
  ["2027年1月31日", "ja"],
])("reads %s in %s", (text, locale) => {
  expect(read(text, locale)).toBe(text === "31. Jan" ? undefined : "2027-01-31");
});

it.each([
  "",
  "soon",
  "31",
  "2/30/2027",
  "13/13/2027",
  "1/2",
  "1/2/3/4",
  "1/2/202",
  "Smarch 3 2027",
])("doesn't take %j for a date", (text) => {
  expect(read(text, "en-US")).toBeUndefined();
});

it("reads back every month it writes, in many languages", () => {
  for (const locale of [
    "en-US",
    "en-GB",
    "de",
    "sl",
    "fr",
    "es",
    "it",
    "pl",
    "cs",
    "ru",
    "ja",
    "ko",
    "pt-BR",
    "hu",
    "fi",
  ])
    for (let month = 0; month < 12; month += 1) {
      const date = new Date(2027, month, 9);
      expect(read(formatDate(date, locale), locale), formatDate(date, locale)).toBe(toText(date));
    }
});

it("turns text into a date and back", () => {
  expect(toText(toDate("0027-03-04") ?? new Date())).toBe("0027-03-04");
  expect(toDate("2027-02-30")).toBeUndefined();
  expect(toDate("2027-1-1")).toBeUndefined();
  expect(toDate(null)).toBeUndefined();
});
