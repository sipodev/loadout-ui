import { ScrollArea } from "@/components/ui/scroll-area";

import { defineStage, file, importOf, tag } from "../stage";

const versions = Array.from({ length: 20 }, (_, index) => `Version ${20 - index}`);

export const scrollArea = defineStage({
  options: [
    {
      id: "orientation",
      label: "Orientation",
      side: "left",
      choices: ["vertical", "horizontal"],
      hint: "The direction it scrolls in. It can also be both.",
    },
    {
      id: "scrollbars",
      label: "Scrollbars",
      side: "right",
      choices: ["always", "hover"],
      hint: "A scrollbar that always shows tells people there is more.",
    },
  ],
  render: ({ orientation, scrollbars }, small) => (
    <ScrollArea
      key={orientation}
      aria-label="Releases"
      orientation={orientation}
      scrollbars={scrollbars}
      className={small ? "h-24 w-32" : "h-40 w-56"}
    >
      <ul className={orientation === "vertical" ? "flex flex-col gap-2" : "flex w-max gap-4"}>
        {versions.map((version) => (
          <li key={version}>{version}</li>
        ))}
      </ul>
    </ScrollArea>
  ),
  code: ({ orientation, scrollbars }) =>
    file(
      [importOf("ScrollArea")],
      tag(
        "ScrollArea",
        [
          'aria-label="Releases"',
          orientation !== "vertical" && `orientation="${orientation}"`,
          scrollbars !== "always" && `scrollbars="${scrollbars}"`,
          'className="h-40 w-56"',
        ],
        tag(
          "ul",
          [
            orientation === "vertical"
              ? 'className="flex flex-col gap-2"'
              : 'className="flex w-max gap-4"',
          ],
          "<li>Version 20</li>",
          "<li>Version 19</li>",
        ),
      ),
    ),
  zoom: 1.2,
  keyboard: "Tab stops on it, arrows, Home and End scroll",
  colors: () => ["foreground", "background"],
  since: "0.8.0",
});
