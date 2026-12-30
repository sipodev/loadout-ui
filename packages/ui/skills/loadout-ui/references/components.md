# Components

Everything here is imported from `loadoutui`. Components also accept the props of the element or Base UI
part they are built on, and `className`. Live examples are at
`https://loadout-ui.web.app/components/<name>`, such as `/components/radio-group`.

| Need                                      | Use                               |
| ----------------------------------------- | --------------------------------- |
| Start an action                           | Button, or IconButton for an icon |
| Go to another page                        | ButtonLink                        |
| Several actions behind one button         | Menu                              |
| Pick one of up to about five options      | RadioGroup                        |
| Pick one of many options                  | Select                            |
| Turn a setting on right away              | Switch                            |
| Tick an option that is saved with a form  | Checkbox                          |
| Ask before something that can't be undone | Dialog                            |
| Say what just happened                    | showToast                         |
| Show a status or a count                  | Badge                             |

## Button, IconButton and ButtonLink

- `variant`: `primary` (default), `secondary`, `ghost`, `destructive`
- `size`: `sm`, `md` (default), `lg`
- `loading` (Button and IconButton): shows a spinner, blocks clicks and keeps keyboard focus

```tsx
import { Button, ButtonLink, IconButton } from "loadoutui";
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

Both need version 0.6.0 or later.

- Badge `variant`: `primary`, `secondary` (default), `outline`, `destructive`
- Progress `value`: a number from `min` (0) to `max` (100), or `null` when it isn't known. `segments`
  draws that many blocks. Name it with `aria-label` or `aria-labelledby`.

```tsx
import { Badge, Progress } from "loadoutui";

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
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Heading,
} from "loadoutui";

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
import { Field, Input, Textarea } from "loadoutui";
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
import { Field, RadioGroup, Select } from "loadoutui";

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

## Checkbox and Switch

The label is the children. Use `checked` or `defaultChecked`, and `onCheckedChange`, which gets a boolean.
Checkbox also has `indeterminate`.

```tsx
import { Checkbox, Switch } from "loadoutui";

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
import { Tab, Tabs, TabsList, TabsPanel } from "loadoutui";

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

## Dialog

Every dialog needs a `DialogTitle`. DialogContent adds the close button in the corner itself. To open or
close it from code, control it with `open` and `onOpenChange`.

```tsx
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "loadoutui";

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
import {
  IconButton,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLinkItem,
  MenuSeparator,
  MenuTrigger,
} from "loadoutui";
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
import { Button, showToast, Toaster } from "loadoutui";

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
import { IconButton, Tooltip } from "loadoutui";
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

## IconProvider

Replaces the icons that components draw themselves: `check`, `minus`, `close`, `alert` and `chevronDown`.
Put it around the app. What you leave out stays the same.

```tsx
import type { ReactNode } from "react";
import { IconProvider } from "loadoutui";
import { Check, ChevronDown, X } from "lucide-react";

const icons = { check: Check, close: X, chevronDown: ChevronDown };

export function Icons({ children }: { children: ReactNode }) {
  return <IconProvider icons={icons}>{children}</IconProvider>;
}
```
