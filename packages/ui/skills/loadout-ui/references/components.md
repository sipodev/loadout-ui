# Components

Add what the project doesn't have yet with `npx loadoutui@latest add <name>`. The name is the folder in each
import below, such as `date-picker`. Components also accept the props of the element or Base UI
part they are built on, and `className`. Live examples are at
`https://loadout-ui.web.app/components/<name>`, such as `/components/radio-group`.

| Need                                      | Use                               |
| ----------------------------------------- | --------------------------------- |
| Start an action                           | Button, or IconButton for an icon |
| Go to another page                        | ButtonLink                        |
| Several actions behind one button         | Menu                              |
| Pick one of up to about five options      | RadioGroup                        |
| Pick one of many options                  | Select                            |
| Search in a long list and pick one        | Combobox                          |
| Enter a date                              | DatePicker, or Calendar on a page |
| Turn a setting on right away              | Switch                            |
| Tick an option that is saved with a form  | Checkbox                          |
| Ask before something that can't be undone | Dialog                            |
| Say what just happened                    | showToast                         |
| Show a status or a count                  | Badge                             |
| Show anything beside a button             | Popover                           |
| Hide text until someone wants it          | Accordion                         |
| Compare rows of data                      | Table, with Pagination            |
| List things with a picture and an action  | ItemList and Item                 |

## Button, IconButton and ButtonLink

- `variant`: `primary` (default), `secondary`, `ghost`, `destructive`
- `size`: `sm`, `md` (default), `lg`
- `loading` (Button and IconButton): shows a spinner, blocks clicks and keeps keyboard focus

```tsx
import { Button, ButtonLink, IconButton } from "@/components/ui/button";
import { Plus, Settings } from "lucide-react";

export function Actions({ saving, onSave }: { saving: boolean; onSave: () => void }) {
  return (
    <>
      <Button loading={saving} onClick={onSave}>
        <Plus />
        Add task
      </Button>
      <IconButton variant="ghost" aria-label="Settings">
        <Settings />
      </IconButton>
      <ButtonLink variant="secondary" href="/docs">
        Read the docs
      </ButtonLink>
    </>
  );
}
```

## Badge and Progress

- Badge `variant`: `primary`, `secondary` (default), `outline`, `destructive`
- Progress `value`: a number from `min` (0) to `max` (100), or `null` when it isn't known. `segments`
  draws that many blocks. Name it with `aria-label` or `aria-labelledby`.

```tsx
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export function Upload() {
  return (
    <>
      <Badge variant="outline">Uploading</Badge>
      <Progress aria-label="Upload" value={40} />
      <Progress aria-label="Health" value={70} segments={10} />
    </>
  );
}
```

## Heading and Card

- Heading `level` (required): 1 to 6, its place in the page's outline. `size` (`sm`, `md`, `lg`, `xl`)
  changes only how large it looks.
- CardTitle is an `h3`. Change the level with `render={<h2 />}`.

```tsx
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";

export function Projects() {
  return (
    <>
      <Heading level={1}>Projects</Heading>
      <Card className="max-w-sm">
        <CardHeader>
          <CardTitle render={<h2 />}>Website redesign</CardTitle>
          <CardDescription>Updated 2 days ago</CardDescription>
        </CardHeader>
        <CardContent>12 open tasks</CardContent>
        <CardFooter>
          <Button variant="secondary">Open</Button>
        </CardFooter>
      </Card>
    </>
  );
}
```

## Field, Label, Input and Textarea

- Field: `label`, `description`, `error`, `disabled`, `name`, `validate`, and one control as its child. It
  connects them for screen readers, so don't add `id` and `htmlFor` yourself.
- Input: `start` and `end` hold an icon or a small IconButton inside the box
- Textarea: `rows`, 3 by default
- Label: only for layouts Field doesn't cover, with `htmlFor`

```tsx
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail } from "lucide-react";

export function Contact() {
  return (
    <>
      <Field label="Email" error="Enter an email address, such as ada@example.com.">
        <Input type="email" start={<Mail />} />
      </Field>
      <Field label="Message" description="Tell us what you expected to happen.">
        <Textarea rows={5} />
      </Field>
    </>
  );
}
```

## Select and RadioGroup

- `items`: `{ value, label, disabled? }`. RadioGroup items also take a `description`.
- `value` or `defaultValue`, and `onValueChange`, which gets the value and not an event
- `placeholder` (Select), `required`, `disabled`, `name`

```tsx
import { useState } from "react";
import { Field } from "@/components/ui/field";
import { RadioGroup } from "@/components/ui/radio-group";
import { Select } from "@/components/ui/select";

const roles = [
  { value: "viewer", label: "Viewer" },
  { value: "editor", label: "Editor" },
];

const plans = [
  { value: "free", label: "Free", description: "Up to 3 projects" },
  { value: "team", label: "Team", description: "Unlimited projects" },
];

export function Access() {
  const [role, setRole] = useState("viewer");
  return (
    <>
      <Field label="Role">
        <Select items={roles} value={role} onValueChange={setRole} />
      </Field>
      <Field label="Plan">
        <RadioGroup items={plans} defaultValue="free" />
      </Field>
    </>
  );
}
```

## Combobox

- `items`: `{ value, label, icon?, disabled? }`. The label is text, because people search in it.
- `value` or `defaultValue`, and `onValueChange`, which gets the value, or `null` when it is emptied
- `onSearch`: gets the text, to load matching items. Keep the picked item among them.
- `placeholder`, `emptyText`, `required`, `disabled`, `name`

```tsx
import { Combobox } from "@/components/ui/combobox";
import { Field } from "@/components/ui/field";

const cities = [
  { value: "lj", label: "Ljubljana" },
  { value: "os", label: "Oslo" },
];

export function City({ onPick }: { onPick: (city: string | null) => void }) {
  return (
    <Field label="City">
      <Combobox items={cities} placeholder="Type to search" onValueChange={onPick} />
    </Field>
  );
}
```

## DatePicker and Calendar

Dates are text such as `"2027-01-31"`, which sort and compare in order.

- `value` or `defaultValue`, and `onValueChange`. A DatePicker gives `null` when it is emptied.
- `min`, `max`, `isDateDisabled(date)`: the dates people can pick
- `monthSelect`: lets people jump to a year, such as for a date of birth
- `weekStartsOn`: 1 (Monday) by default, 0 for Sunday
- `locale`: the page's `lang` by default. `labels` translates the rest.
- DatePicker also takes `required`, `disabled`, `name` and `placeholder`. People can type in it.
- In Next.js with Cache Components, put `<Suspense>` around a Calendar, because it reads the current date.

```tsx
import { Calendar } from "@/components/ui/calendar";
import { DatePicker } from "@/components/ui/date-picker";
import { Field } from "@/components/ui/field";

export function Booking({ onDay }: { onDay: (day: string) => void }) {
  return (
    <>
      <Field label="Start date" name="start">
        <DatePicker required min="2027-01-01" />
      </Field>
      <Calendar aria-label="Day of the visit" onValueChange={onDay} />
    </>
  );
}
```

## Checkbox and Switch

The label is the children. Use `checked` or `defaultChecked`, and `onCheckedChange`, which gets a boolean.
Checkbox also has `indeterminate`.

```tsx
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";

export function Settings({ onChange }: { onChange: (on: boolean) => void }) {
  return (
    <>
      <Switch defaultChecked onCheckedChange={onChange}>
        Email reminders
      </Switch>
      <Checkbox defaultChecked>Send me a copy</Checkbox>
    </>
  );
}
```

## Tabs

Give TabsList an `aria-label`. Each `Tab` and its `TabsPanel` share a `value`. Control it with `value` and
`onValueChange`.

```tsx
import { Tab, Tabs, TabsList, TabsPanel } from "@/components/ui/tabs";

export function Project() {
  return (
    <Tabs defaultValue="overview">
      <TabsList aria-label="Project">
        <Tab value="overview">Overview</Tab>
        <Tab value="members">Members</Tab>
      </TabsList>
      <TabsPanel value="overview">12 open tasks</TabsPanel>
      <TabsPanel value="members">Ada, Grace and Alan</TabsPanel>
    </Tabs>
  );
}
```

## Accordion

`defaultValue` and `value` are arrays. Set `multiple` to let several sections
be open, and `level` (3) to the heading level of the titles.

```tsx
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Questions() {
  return (
    <Accordion defaultValue={["refund"]}>
      <AccordionItem value="refund">
        <AccordionTrigger>Can I get a refund?</AccordionTrigger>
        <AccordionPanel>Yes, within 30 days.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
```

## Table and Pagination

- Table: `size` (`sm`, `md`) and `striped`. Name it with a TableCaption or `aria-label`. It scrolls sideways
  on its own.
- `numeric` on TableHead and TableCell lines numbers up on the right
- TableHead `sort` (`ascending`, `descending`, `none`) and `onSort`: you sort the rows. Use
  `scope="row"` for the cell that names a row.
- TableRow `selected`. TableFooter holds totals.
- Pagination: `page` starts at 1, `pageCount`, `onPageChange`. For links, `href={(page) => ...}` or
  `render={(page) => <Link to={...} />}`.

```tsx
import { Pagination } from "@/components/ui/pagination";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface InvoicesProps {
  rows: { id: string; amount: string }[];
  total: string;
  page: number;
  onPage: (page: number) => void;
}

export function Invoices({ rows, total, page, onPage }: InvoicesProps) {
  return (
    <>
      <Table>
        <TableCaption>Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Number</TableHead>
            <TableHead numeric>Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(({ id, amount }) => (
            <TableRow key={id}>
              <TableHead scope="row">{id}</TableHead>
              <TableCell numeric>{amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableHead scope="row">Total</TableHead>
            <TableCell numeric>{total}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
      <Pagination page={page} pageCount={12} onPageChange={onPage} />
    </>
  );
}
```

## Item and ItemList

- Item: `title`, `description`, `media` (an icon or an `img`), `action` (any control), `variant` (`plain`,
  `outline`)
- `href`, or `render={<Link to="/team" />}`, makes the whole item a link. The action stays separate.
- ItemList: `divided` draws a line between the items

```tsx
import { Button } from "@/components/ui/button";
import { Item, ItemList } from "@/components/ui/item";
import { User } from "lucide-react";

export function Team() {
  return (
    <ItemList aria-label="Team" divided>
      <Item
        media={<User />}
        title="Ada"
        description="Owner"
        action={<Button size="sm">Edit</Button>}
      />
      <Item media={<User />} title="Grace" href="/team/grace" />
    </ItemList>
  );
}
```

## ScrollArea

Give it a height or width in `className`, and a name. `orientation` is
`vertical`, `horizontal` or `both`, and `scrollbars` is `always` or `hover`. For your own element that
already scrolls, the class `scrollbar-theme` colours the browser's scrollbar.

```tsx
import { ScrollArea } from "@/components/ui/scroll-area";

export function Log({ lines }: { lines: string[] }) {
  return (
    <ScrollArea aria-label="Log" className="h-48">
      {lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </ScrollArea>
  );
}
```

## Popover

Name it with a PopoverTitle, or `aria-label` on PopoverContent.
PopoverContent takes `side` (`bottom`) and `align` (`center`). Control it with `open` and `onOpenChange`.

```tsx
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

export function Share() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" />}>Share</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Share this project</PopoverTitle>
        <PopoverDescription>Anyone with the link can see it.</PopoverDescription>
        <PopoverClose render={<Button size="sm" />}>Done</PopoverClose>
      </PopoverContent>
    </Popover>
  );
}
```

## Dialog

Every dialog needs a `DialogTitle`. DialogContent adds the close button in the corner itself. To open or
close it from code, control it with `open` and `onOpenChange`.

```tsx
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function DeleteProject({ onDelete }: { onDelete: () => void }) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="destructive" />}>Delete project</DialogTrigger>
      <DialogContent>
        <DialogTitle>Delete this project?</DialogTitle>
        <DialogDescription>Its 12 tasks are deleted too. This can't be undone.</DialogDescription>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
          <DialogClose render={<Button variant="destructive" />} onClick={onDelete}>
            Delete project
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

## Menu

- MenuContent: `side` (`bottom` by default) and `align` (`start` by default)
- MenuItem: `onClick`, `disabled`, `destructive`
- MenuLinkItem: an item that is a link, with `href`
- MenuCheckboxItem: `checked` and `onCheckedChange`
- MenuGroup: groups items under a `label`

```tsx
import { IconButton } from "@/components/ui/button";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLinkItem,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu";
import { Ellipsis, Pencil } from "lucide-react";

interface TaskMenuProps {
  showDone: boolean;
  onShowDone: (show: boolean) => void;
  onRename: () => void;
  onDelete: () => void;
}

export function TaskMenu({ showDone, onShowDone, onRename, onDelete }: TaskMenuProps) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <IconButton variant="ghost" aria-label="Task actions">
            <Ellipsis />
          </IconButton>
        }
      />
      <MenuContent align="end">
        <MenuItem onClick={onRename}>
          <Pencil />
          Rename
        </MenuItem>
        <MenuLinkItem href="/help">Help</MenuLinkItem>
        <MenuGroup label="Show">
          <MenuCheckboxItem checked={showDone} onCheckedChange={onShowDone}>
            Finished tasks
          </MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem destructive onClick={onDelete}>
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
```

## Messages: Toaster, showToast and closeToast

Render one `<Toaster />` in the app. Then call `showToast` from any browser code. There is no hook.

- `title` (required), `description`, `type` (`success` or `error`)
- `action`: one button, `{ label, onClick }`
- `timeout` in milliseconds. 0 keeps the message until it is closed.
- `id`: a new message with the same id replaces the old one. `closeToast(id)` closes it.

```tsx
import { Button } from "@/components/ui/button";
import { showToast, Toaster } from "@/components/ui/toast";

export function App({ onUndo }: { onUndo: () => void }) {
  return (
    <>
      <Button
        onClick={() =>
          showToast({
            type: "success",
            title: "Task archived",
            action: { label: "Undo", onClick: onUndo },
          })
        }
      >
        Archive
      </Button>
      <Toaster />
    </>
  );
}
```

## Tooltip

Takes `content` and one element that can have focus. Touch screens don't show tooltips, so never put needed
information in one. An icon button still needs its `aria-label`.

```tsx
import { IconButton } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { Plus } from "lucide-react";

export function AddTask() {
  return (
    <Tooltip content="Add a task">
      <IconButton aria-label="Add a task">
        <Plus />
      </IconButton>
    </Tooltip>
  );
}
```

## Icons the components draw

Components draw `check`, `minus`, `close`, `alert`, `chevronDown` and `calendar` themselves. To change one in the
whole app, edit `components/ui/icon/icons.tsx`. To use others in one part, put an `IconProvider` around it.
What you leave out stays the same.

```tsx
import type { ReactNode } from "react";
import { IconProvider } from "@/components/ui/icon";
import { Check, ChevronDown, X } from "lucide-react";

const icons = { check: Check, close: X, chevronDown: ChevronDown };

export function Icons({ children }: { children: ReactNode }) {
  return <IconProvider icons={icons}>{children}</IconProvider>;
}
```
