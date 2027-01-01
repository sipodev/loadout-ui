import type { ReactElement } from "react";
import { clsx } from "clsx";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Combobox } from "@/components/ui/combobox";
import { DatePicker } from "@/components/ui/date-picker";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Item } from "@/components/ui/item";
import { Pagination } from "@/components/ui/pagination";
import { Progress } from "@/components/ui/progress";
import { RadioGroup } from "@/components/ui/radio-group";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tab, Tabs, TabsList } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

import { Ico } from "../customizer/icons";

const popup =
  "w-28 border-theme border-solid rounded-theme border-border bg-surface text-surface-foreground shadow-theme";

/**
 * Every component, small and still, by the address of its page. A dialog, a menu, a message and a
 * tooltip are drawn from the same classes, because the real ones only exist while they are open.
 */
const previews: Record<string, () => ReactElement> = {
  accordion: () => (
    <Accordion defaultValue={["one"]} className="w-28 text-sm">
      <AccordionItem value="one">
        <AccordionTrigger className="min-h-0 py-1.5 text-sm">Plan</AccordionTrigger>
        <AccordionPanel className="pb-2 text-sm">Team</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="two">
        <AccordionTrigger className="min-h-0 py-1.5 text-sm">Seats</AccordionTrigger>
      </AccordionItem>
    </Accordion>
  ),
  badge: () => <Badge variant="primary">New</Badge>,
  button: () => <Button>Save</Button>,
  calendar: () => (
    <span className="grid grid-cols-5 gap-1 text-center text-xs tabular-nums">
      {Array.from({ length: 20 }, (_, index) => (
        <span
          key={index}
          className={clsx(
            "flex size-5 items-center justify-center rounded-theme-xs",
            index === 12 && "bg-primary text-primary-foreground",
          )}
        >
          {index + 1}
        </span>
      ))}
    </span>
  ),
  card: () => (
    <Card className="w-28">
      <CardHeader className="p-3">
        <CardTitle render={<p />}>Team plan</CardTitle>
        <CardDescription>5 seats</CardDescription>
      </CardHeader>
    </Card>
  ),
  checkbox: () => <Checkbox defaultChecked>Remember</Checkbox>,
  combobox: () => (
    <div className="flex flex-col gap-1">
      <Combobox aria-label="City" placeholder="Os" items={[]} className="w-28" />
      <p className={`${popup} p-1 text-sm`}>
        <span className="block rounded-theme-sm bg-muted px-2 py-1">Oslo</span>
      </p>
    </div>
  ),
  "date-picker": () => (
    <DatePicker aria-label="Date" defaultValue="2027-01-31" className="w-40 scale-[0.85]" />
  ),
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
  item: () => (
    <Item media={<Ico name="mail" />} title="Email" description="Daily" className="w-32 p-0" />
  ),
  menu: () => (
    <div className={`${popup} p-1 text-sm`}>
      <p className="px-2 py-1">Rename</p>
      <p className="rounded-theme-sm bg-muted px-2 py-1">Duplicate</p>
      <p className="px-2 py-1">Archive</p>
    </div>
  ),
  pagination: () => (
    <Pagination aria-label="Pages" page={2} pageCount={2} className="w-max scale-90" />
  ),
  popover: () => (
    <div className="flex flex-col items-center gap-1.5">
      <Button size="sm" variant="secondary">
        Share
      </Button>
      <p className={`${popup} p-2 text-center text-sm`}>Link copied</p>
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
  "scroll-area": () => (
    <span className="relative flex h-24 w-24 flex-col gap-1.5 overflow-hidden pr-4 text-sm">
      {["Monday", "Tuesday", "Wednesday", "Thursday"].map((day) => (
        <span key={day}>{day}</span>
      ))}
      <span className="absolute top-1 right-0 h-10 w-2 rounded-theme-xs bg-input" />
    </span>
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
  table: () => (
    <div className="w-32">
      <Table size="sm" aria-label="Team">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead numeric>Age</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Ada</TableCell>
            <TableCell numeric>36</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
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
