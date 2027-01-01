import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { offOn } from "../on-off";
import { TextSketch } from "../sketches";
import { defineStage, file, tag, importOf } from "../stage";

export const card = defineStage({
  options: [
    {
      id: "description",
      label: "Description",
      side: "left",
      choices: offOn,
      initial: "On",
      hint: "One line about the title. Leave it out if the title says enough.",
    },
    {
      id: "footer",
      label: "Footer",
      side: "left",
      choices: offOn,
      initial: "On",
      hint: "Holds the actions for the card, lined up on the right.",
    },
    {
      id: "level",
      label: "Title level",
      side: "right",
      choices: ["h2", "h3", "h4"],
      initial: "h3",
      hint: "Pick it by where the card sits on the page. It looks the same.",
      draw: (level) => <TextSketch>{level}</TextSketch>,
    },
  ],
  render: ({ description, footer }, small) => (
    <Card className={small ? "w-48" : "w-72 max-w-full"}>
      <CardHeader>
        {/* Not a heading here, because it would end up in this page's outline. */}
        <CardTitle render={<p />}>Website redesign</CardTitle>
        {description === "On" && <CardDescription>Updated 2 days ago</CardDescription>}
      </CardHeader>
      <CardContent>12 open tasks</CardContent>
      {footer === "On" && (
        <CardFooter>
          <Button variant="secondary">Open</Button>
        </CardFooter>
      )}
    </Card>
  ),
  code: ({ description, footer, level }) =>
    file(
      [
        importOf(
          "Card",
          "CardContent",
          "CardHeader",
          "CardTitle",
          description === "On" && "CardDescription",
          footer === "On" && "CardFooter",
          footer === "On" && "Button",
        ),
      ],
      tag(
        "Card",
        [],
        tag(
          "CardHeader",
          [],
          tag("CardTitle", [level !== "h3" && `render={<${level} />}`], "Website redesign"),
          description === "On" && tag("CardDescription", [], "Updated 2 days ago"),
        ),
        tag("CardContent", [], "12 open tasks"),
        footer === "On" && tag("CardFooter", [], tag("Button", ['variant="secondary"'], "Open")),
      ),
    ),
  zoom: 1.15,
  keyboard: "Nothing, it holds other parts",
  colors: () => ["surface-foreground", "surface"],
  since: "0.1.0",
});
