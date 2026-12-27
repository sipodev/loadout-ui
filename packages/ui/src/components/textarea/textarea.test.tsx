import { expect, it, vi } from "vitest";
import { render } from "vitest-browser-react";

import { Textarea } from "./textarea";

it("passes props, events and ref to the textarea", async () => {
  const onChange = vi.fn();
  const ref = { current: null as HTMLTextAreaElement | null };
  const screen = await render(
    <Textarea aria-label="Notes" rows={5} maxLength={10} onChange={onChange} ref={ref} />,
  );
  const textarea = screen.getByRole("textbox", { name: "Notes" });
  await textarea.fill("Hello");

  expect(ref.current).toBe(textarea.element());
  expect(ref.current).toMatchObject({ rows: 5, maxLength: 10, value: "Hello" });
  expect(onChange).toHaveBeenCalled();
});
