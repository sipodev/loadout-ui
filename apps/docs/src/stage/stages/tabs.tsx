import { Tab, Tabs, TabsList, TabsPanel } from "@/components/ui/tabs";

import { Ico } from "../../customizer/icons";
import { offOn } from "../on-off";
import { defineStage, file, iconImport, iconTag, tag, importOf } from "../stage";

export const tabs = defineStage({
  options: [
    {
      id: "icons",
      label: "Icons",
      side: "left",
      choices: ["None", "Before the text"],
      hint: "Give every tab an icon or none.",
    },
    {
      id: "disabled",
      label: "Last tab disabled",
      side: "right",
      choices: offOn,
      hint: "Hide a tab people can never open, and disable one they can open later.",
    },
  ],
  render: ({ icons, disabled }, small) => (
    <Tabs defaultValue="inbox" className={small ? "w-max" : "w-64 max-w-full"}>
      <TabsList aria-label="Messages">
        <Tab value="inbox">
          {icons !== "None" && <Ico name="mail" />}
          Inbox
        </Tab>
        <Tab value="drafts" disabled={disabled === "On"}>
          {icons !== "None" && <Ico name="save" />}
          Drafts
        </Tab>
      </TabsList>
      {!small && (
        <>
          <TabsPanel value="inbox">3 new messages</TabsPanel>
          <TabsPanel value="drafts">1 draft</TabsPanel>
        </>
      )}
    </Tabs>
  ),
  code: ({ icons, disabled }, from) =>
    file(
      [
        importOf("Tab", "Tabs", "TabsList", "TabsPanel"),
        icons !== "None" && iconImport("mail", from),
        icons !== "None" && iconImport("save", from),
      ],
      tag(
        "Tabs",
        ['defaultValue="inbox"'],
        tag(
          "TabsList",
          ['aria-label="Messages"'],
          tag("Tab", ['value="inbox"'], icons !== "None" && iconTag("mail", from), "Inbox"),
          tag(
            "Tab",
            ['value="drafts"', disabled === "On" && "disabled"],
            icons !== "None" && iconTag("save", from),
            "Drafts",
          ),
        ),
        tag("TabsPanel", ['value="inbox"'], "3 new messages"),
        tag("TabsPanel", ['value="drafts"'], "1 draft"),
      ),
    ),
  zoom: 1.3,
  keyboard: "Tab moves to it, and arrows change the tab",
  colors: () => ["foreground", "background"],
  since: "0.1.0",
});
