import { useState } from "react";
import { Pagination } from "@/components/ui/pagination";

import { TextSketch } from "../sketches";
import { defineStage, file, importOf, tag } from "../stage";

function Live({ pageCount, siblings }: { pageCount: number; siblings: number }) {
  const [page, setPage] = useState(1);
  return (
    <Pagination
      // The page has another one, between its neighbours.
      aria-label="Results"
      page={Math.min(page, pageCount)}
      pageCount={pageCount}
      siblings={siblings}
      onPageChange={setPage}
    />
  );
}

export const pagination = defineStage({
  options: [
    {
      id: "pages",
      label: "Pages",
      side: "left",
      choices: ["3", "12"],
      initial: "12",
      hint: "With many pages, the ones far from the current page stay out.",
      draw: (pages) => <TextSketch>{pages}</TextSketch>,
    },
    {
      id: "siblings",
      label: "Siblings",
      side: "right",
      choices: ["0", "1"],
      initial: "1",
      hint: "How many pages show on each side of the current one.",
      draw: (siblings) => <TextSketch>{siblings === "0" ? "5" : "4 5 6"}</TextSketch>,
    },
  ],
  render: ({ pages, siblings }) => <Live pageCount={Number(pages)} siblings={Number(siblings)} />,
  code: ({ pages, siblings }) =>
    file(
      ['import { useState } from "react";', importOf("Pagination")],
      `export function Pages() {
  const [page, setPage] = useState(1);
  return ${
    siblings === "0"
      ? `(
    <Pagination page={page} pageCount={${pages}} siblings={0} onPageChange={setPage} />
  )`
      : tag("Pagination", ["page={page}", `pageCount={${pages}}`, "onPageChange={setPage}"])
  };
}`,
    ),
  zoom: 1,
  keyboard: "Tab moves between pages, Enter opens one",
  colors: () => ["primary-foreground", "primary"],
  since: "0.8.0",
});
