import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, IconButton } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { showToast } from "@/components/ui/toast";
import type { ThemeId } from "loadoutui/themes";

import { Ico, type IconName } from "./icons";

interface RigContent {
  title: string;
  badge: string;
  body: string;
  progress: { label: string; value: number; max: number; segments?: number };
  secondary: string;
  primary: { label: string; done: string };
  input: { label: string; placeholder: string; icon: IconName };
  action: { label: string; done: string; icon: IconName };
}

const contents: Record<ThemeId, RigContent> = {
  basic: {
    title: "Website relaunch",
    badge: "On track",
    body: "Design review is on Thursday. Four tasks are still open.",
    progress: { label: "Tasks done", value: 16, max: 20 },
    secondary: "View tasks",
    primary: { label: "Open project", done: "Website relaunch opened" },
    input: { label: "Invite by email", placeholder: "maya@harbor.team", icon: "mail" },
    action: { label: "Send invite", done: "Invite sent", icon: "plus" },
  },
  retro: {
    title: "Mira the Bold",
    badge: "Knight",
    body: "Holds the north gate. Strong against archers, slow in mud.",
    progress: { label: "Health", value: 64, max: 100, segments: 10 },
    secondary: "Stats",
    primary: { label: "Start quest", done: "Mira set out for the north gate" },
    input: { label: "Hero name", placeholder: "Rename hero", icon: "user" },
    action: { label: "Save name", done: "Name saved", icon: "save" },
  },
  terminal: {
    title: "deploy api",
    badge: "running",
    body: "Rolling out build 4f2a91c to three regions. Two are done.",
    progress: { label: "Regions", value: 2, max: 3, segments: 12 },
    secondary: "View log",
    primary: { label: "Promote", done: "Build 4f2a91c promoted" },
    input: { label: "Tag this build", placeholder: "v2.14.0", icon: "terminal" },
    action: { label: "Add tag", done: "Tag added", icon: "plus" },
  },
};

/**
 * One piece of interface with every part a slot can change. The data-part attributes are where the
 * lines and marks go.
 */
export function Rig({ theme }: { theme: ThemeId }): ReactElement {
  const { title, badge, body, progress, secondary, primary, input, action } = contents[theme];
  return (
    <Card data-part="rig" className="w-80 max-w-full shrink-0">
      {theme === "terminal" && (
        <p className="flex min-h-8 items-center gap-2 border-b-theme border-solid border-border bg-muted px-4 py-1 text-sm text-muted-foreground">
          <Ico name="server" />
          <span className="grow">eu-west-1</span>
          tty2
        </p>
      )}
      <CardContent className="flex flex-col gap-4 p-5">
        <div data-part="text" className="flex flex-col gap-1.5">
          <div className="flex items-start justify-between gap-3">
            <Heading level={2} size="md" data-part="heading" className="min-w-0 wrap-anywhere">
              {title}
            </Heading>
            <Badge data-part="badge" variant={theme === "terminal" ? "outline" : "primary"}>
              {badge}
            </Badge>
          </div>
          <p data-part="body" className="text-sm">
            {body}
          </p>
        </div>
        <div className="flex flex-col gap-1.5">
          <p className="flex justify-between gap-3 text-sm">
            <span>{progress.label}</span>
            <span>
              {progress.value} of {progress.max}
            </span>
          </p>
          <Progress
            data-part="progress"
            aria-label={progress.label}
            value={progress.value}
            max={progress.max}
            {...(progress.segments && { segments: progress.segments })}
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            className="min-w-0 flex-1"
            onClick={() => showToast({ title: secondary })}
          >
            {secondary}
          </Button>
          <Button
            data-part="primary"
            className="min-w-0 flex-1"
            onClick={() => showToast({ type: "success", title: primary.done })}
          >
            {primary.label}
          </Button>
        </div>
        <div className="flex gap-2">
          <div data-part="input" className="min-w-0 flex-1">
            <Input
              aria-label={input.label}
              placeholder={input.placeholder}
              autoComplete="off"
              start={
                <span data-part="input-icon" className="inline-flex">
                  <Ico name={input.icon} />
                </span>
              }
            />
          </div>
          <IconButton
            variant="secondary"
            aria-label={action.label}
            onClick={() => showToast({ title: action.done })}
          >
            <span data-part="glyph" className="inline-flex">
              <Ico name={action.icon} />
            </span>
          </IconButton>
        </div>
      </CardContent>
    </Card>
  );
}
