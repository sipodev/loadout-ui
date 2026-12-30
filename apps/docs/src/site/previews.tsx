import type { ReactElement } from "react";
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Field,
  Input,
  Progress,
  RadioGroup,
  Select,
  Switch,
  Tab,
  Tabs,
  TabsList,
  Textarea,
} from "loadoutui";

import { Ico } from "../customizer/icons";

const popup =
  "w-28 border-theme border-solid rounded-theme border-border bg-surface text-surface-foreground shadow-theme";

/**
 * Every component, small and still, by the address of its page. A dialog, a menu, a message and a
 * tooltip are drawn from the same classes, because the real ones only exist while they are open.
 */
const previews: Record<string, () => ReactElement> = {
  badge: () => <Badge variant="primary">New</Badge>,
  button: () => <Button>Save</Button>,
  card: () => (
    <Card className="w-28">
      <CardHeader className="p-3">
        <CardTitle render={<p />}>Team plan</CardTitle>
        <CardDescription>5 seats</CardDescription>
      </CardHeader>
    </Card>
  ),
  checkbox: () => <Checkbox defaultChecked>Remember</Checkbox>,
  dialog: () => (
    <div className={`${popup} p-3 text-sm`}>
      <p className="flex items-center justify-between font-medium">
        Delete it?
        <Ico name="close" />
      </p>
      <p className="mt-3 flex justify-end gap-1 text-xs">
        <span className="rounded-theme-sm bg-secondary px-2 py-1 text-secondary-foreground">
          No
        </span>
        <span className="rounded-theme-sm bg-destructive px-2 py-1 text-destructive-foreground">
          Delete
        </span>
      </p>
    </div>
  ),
  field: () => (
    <Field label="Email" description="For sign-in" className="w-28">
      <Input />
    </Field>
  ),
  heading: () => (
    <span className="font-display text-display-lg font-(weight:--ui-display-weight)">Title</span>
  ),
  input: () => (
    <Input
      aria-label="Search"
      placeholder="Search"
      start={<Ico name="search" />}
      className="w-28"
    />
  ),
  menu: () => (
    <div className={`${popup} p-1 text-sm`}>
      <p className="px-2 py-1">Rename</p>
      <p className="rounded-theme-sm bg-muted px-2 py-1">Duplicate</p>
      <p className="px-2 py-1">Archive</p>
    </div>
  ),
  progress: () => <Progress value={60} aria-label="Progress" className="w-28" />,
  "radio-group": () => (
    <RadioGroup
      aria-label="Plan"
      defaultValue="team"
      items={[
        { value: "free", label: "Free" },
        { value: "team", label: "Team" },
      ]}
    />
  ),
  select: () => (
    <Select
      aria-label="Role"
      defaultValue="editor"
      className="w-28"
      items={[{ value: "editor", label: "Editor" }]}
    />
  ),
  switch: () => <Switch defaultChecked>Alerts</Switch>,
  tabs: () => (
    <Tabs defaultValue="list">
      <TabsList aria-label="View">
        <Tab value="list">List</Tab>
        <Tab value="map">Map</Tab>
      </TabsList>
    </Tabs>
  ),
  textarea: () => (
    <Textarea aria-label="Note" rows={3} defaultValue="Looks good to me." className="w-28" />
  ),
  toast: () => (
    <p className={`${popup} flex items-center gap-2 p-3 text-sm`}>
      <Ico name="check" />
      Saved
    </p>
  ),
  tooltip: () => (
    <span className="flex flex-col items-center gap-1.5">
      <span className="rounded-theme-sm bg-foreground px-2 py-1 text-xs text-background">
        Copy link
      </span>
      <Button variant="secondary">Share</Button>
    </span>
  ),
  form: () => (
    <span className="flex w-28 flex-col gap-2">
      <Input aria-label="Name" placeholder="Name" />
      <Button size="sm">Send</Button>
    </span>
  ),
  "form-validation": () => (
    <Field label="Email" error="Add the @." className="w-28">
      <Input defaultValue="maya" />
    </Field>
  ),
};

/** The last part of a page's address, such as "radio-group". */
export const slugOf = (path: string) => path.split("/").at(-1) ?? "";

/** A component as a picture. It can't be used or focused, because the slot around it is a link. */
export function Preview({ path }: { path: string }) {
  return (
    <span
      inert
      aria-hidden="true"
      className="absolute inset-1/2 flex size-34 -translate-1/2 scale-[0.65] items-center justify-center select-none sm:scale-[0.78]"
    >
      <span className="flex flex-col text-left">{previews[slugOf(path)]?.()}</span>
    </span>
  );
}
