// Basic theme canvas: parts of a team app. Every block works on its own state.
import { useState, type ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, IconButton } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Form, FormActions, FormSubmit } from "@/components/ui/form";
import { Heading } from "@/components/ui/heading";
import { Input } from "@/components/ui/input";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu";
import { Progress } from "@/components/ui/progress";
import { RadioGroup } from "@/components/ui/radio-group";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tab, Tabs, TabsList, TabsPanel } from "@/components/ui/tabs";
import { showToast } from "@/components/ui/toast";
import { Tooltip } from "@/components/ui/tooltip";

import { Ico } from "../icons";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function SignIn(): ReactElement {
  return (
    <Card className="@3xl:col-span-5">
      <CardHeader>
        <CardTitle render={<h2 />}>Sign in to Harbor</CardTitle>
        <CardDescription>Use the email your team invited.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form<{ email: string; password: string }>
          onFormSubmit={async (values) => {
            await wait(700);
            showToast({
              type: "success",
              title: "Signed in",
              description: `Welcome back, ${values.email}.`,
            });
          }}
        >
          <Field name="email" label="Email">
            <Input type="email" required autoComplete="off" placeholder="maya@harbor.team" />
          </Field>
          <Field
            name="password"
            label="Password"
            description="At least 8 characters."
            validate={(value) =>
              String(value ?? "").length < 8 ? "Use at least 8 characters." : null
            }
          >
            <Input type="password" required autoComplete="off" />
          </Field>
          <Checkbox name="remember" defaultChecked>
            Keep me signed in on this device
          </Checkbox>
          <FormActions>
            <FormSubmit>Sign in</FormSubmit>
            <Button
              variant="ghost"
              onClick={() =>
                showToast({
                  title: "Check your inbox",
                  description: "We sent a link to reset your password.",
                })
              }
            >
              Forgot password
            </Button>
          </FormActions>
        </Form>
      </CardContent>
    </Card>
  );
}

type Status = "On track" | "At risk" | "Done";
interface Project {
  name: string;
  owner: string;
  progress: number;
  status: Status;
}
const statusBadge = { "On track": "secondary", "At risk": "destructive", Done: "primary" } as const;
const filters = ["All", "On track", "At risk", "Done"] as const;

function Projects(): ReactElement {
  const [projects, setProjects] = useState<Project[]>([
    { name: "Website redesign", owner: "Maya Okafor", progress: 72, status: "On track" },
    { name: "Billing migration", owner: "Jonas Weber", progress: 38, status: "At risk" },
    { name: "Mobile onboarding", owner: "Priya Nair", progress: 100, status: "Done" },
    { name: "Q1 customer research", owner: "Tomás Silva", progress: 15, status: "On track" },
  ]);
  const mark = (name: string, status: Status) => {
    setProjects((list) =>
      list.map((item) =>
        item.name === name
          ? { ...item, status, progress: status === "Done" ? 100 : item.progress }
          : item,
      ),
    );
    showToast({ title: `${name} marked ${status.toLowerCase()}` });
  };
  return (
    <section aria-labelledby="projects-title" className="@3xl:col-span-7">
      <div className="flex items-baseline justify-between gap-4">
        <Heading level={2} size="md" id="projects-title">
          Projects
        </Heading>
        <p className="text-sm text-muted-foreground">
          {projects.filter((item) => item.status !== "Done").length} open
        </p>
      </div>
      <Tabs defaultValue="All" className="mt-2 gap-0">
        <TabsList aria-label="Filter projects">
          {filters.map((filter) => (
            <Tab key={filter} value={filter}>
              {filter}
            </Tab>
          ))}
        </TabsList>
        {filters.map((filter) => {
          const shown = projects.filter((item) => filter === "All" || item.status === filter);
          return (
            <TabsPanel key={filter} value={filter}>
              {shown.length === 0 && (
                <p className="py-6 text-sm text-muted-foreground">No projects here.</p>
              )}
              <ul>
                {shown.map((item) => (
                  <li
                    key={item.name}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 border-b-theme border-solid border-border py-3"
                  >
                    <div className="min-w-0">
                      <p className="wrap-anywhere font-medium">{item.name}</p>
                      <p className="wrap-anywhere text-sm text-muted-foreground">{item.owner}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={statusBadge[item.status]}>{item.status}</Badge>
                      <Menu>
                        <MenuTrigger
                          render={
                            <IconButton
                              variant="ghost"
                              size="sm"
                              aria-label={`Actions for ${item.name}`}
                            >
                              <Ico name="more" />
                            </IconButton>
                          }
                        />
                        <MenuContent align="end">
                          {(["On track", "At risk", "Done"] as const)
                            .filter((status) => status !== item.status)
                            .map((status) => (
                              <MenuItem key={status} onClick={() => mark(item.name, status)}>
                                Mark {status.toLowerCase()}
                              </MenuItem>
                            ))}
                        </MenuContent>
                      </Menu>
                    </div>
                    <div className="col-span-2 flex items-center gap-3">
                      <Progress value={item.progress} aria-label={`${item.name} progress`} />
                      <span className="w-10 shrink-0 text-right text-sm text-muted-foreground tabular-nums">
                        {item.progress}%
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </TabsPanel>
          );
        })}
      </Tabs>
    </section>
  );
}

const roles = [
  { value: "admin", label: "Admin" },
  { value: "member", label: "Member" },
  { value: "viewer", label: "Viewer" },
] as const;
type Role = (typeof roles)[number]["value"];

function Invite(): ReactElement {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("member");
  const [error, setError] = useState("");
  const [invites, setInvites] = useState<{ email: string; role: Role }[]>([
    { email: "lena.fischer@harbor.team", role: "admin" },
    { email: "sam.ortiz@harbor.team", role: "viewer" },
  ]);
  const send = () => {
    const address = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address))
      return setError("Enter an email address, such as ana@harbor.team.");
    if (invites.some((item) => item.email === address))
      return setError("This person already has an invite.");
    setInvites((list) => [{ email: address, role }, ...list]);
    setEmail("");
    setError("");
    showToast({ type: "success", title: "Invite sent", description: address });
  };
  return (
    <Card className="@3xl:col-span-7">
      <CardHeader>
        <CardTitle render={<h2 />}>Invite people</CardTitle>
        <CardDescription>They get an email with a link to join Harbor.</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          noValidate
          className="flex flex-wrap items-end gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            send();
          }}
        >
          <Field label="Email" className="min-w-48 flex-1" {...(error ? { error } : {})}>
            <Input
              type="email"
              value={email}
              autoComplete="off"
              onChange={(event) => setEmail(event.target.value)}
              start={undefined}
            />
          </Field>
          <Field label="Role" className="w-36">
            <Select items={roles} value={role} onValueChange={setRole} />
          </Field>
          <Button type="submit">
            <Ico name="mail" />
            Send invite
          </Button>
        </form>
        <h3 className="mt-5 text-sm font-medium text-muted-foreground">Waiting to join</h3>
        <ul>
          {invites.map((item) => (
            <li
              key={item.email}
              className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 border-b-theme border-solid border-border py-2 last:border-b-0"
            >
              <span className="wrap-anywhere">{item.email}</span>
              <Badge variant="outline">
                {roles.find((entry) => entry.value === item.role)?.label}
              </Badge>
              <Tooltip content="Cancel invite">
                <IconButton
                  variant="ghost"
                  size="sm"
                  aria-label={`Cancel invite for ${item.email}`}
                  onClick={() =>
                    setInvites((list) => list.filter((entry) => entry.email !== item.email))
                  }
                >
                  <Ico name="close" />
                </IconButton>
              </Tooltip>
            </li>
          ))}
          {invites.length === 0 && (
            <li className="py-2 text-sm text-muted-foreground">Nobody is waiting.</li>
          )}
        </ul>
      </CardContent>
    </Card>
  );
}

const alerts = [
  { id: "mentions", label: "Mentions", detail: "When someone mentions you in a comment" },
  { id: "assigned", label: "Assigned tasks", detail: "When a task becomes yours" },
  { id: "updates", label: "Project updates", detail: "Status changes on projects you follow" },
] as const;

function Notifications(): ReactElement {
  const [paused, setPaused] = useState(false);
  const [on, setOn] = useState<Record<string, boolean>>({
    mentions: true,
    assigned: true,
    updates: false,
  });
  const [summary, setSummary] = useState("weekly");
  return (
    <section aria-labelledby="alerts-title" className="@3xl:col-span-5 @3xl:pt-5">
      <div className="flex items-center gap-2">
        <Ico name="bell" />
        <Heading level={2} size="md" id="alerts-title">
          Notification settings
        </Heading>
      </div>
      <div className="mt-4 flex flex-col gap-4">
        {alerts.map((item) => (
          <Switch
            key={item.id}
            checked={Boolean(on[item.id]) && !paused}
            disabled={paused}
            onCheckedChange={(checked) => setOn((state) => ({ ...state, [item.id]: checked }))}
          >
            <span className="flex flex-col">
              <span>{item.label}</span>
              <span className="text-sm text-muted-foreground">{item.detail}</span>
            </span>
          </Switch>
        ))}
        <Field label="Summary email">
          <RadioGroup
            value={summary}
            disabled={paused}
            onValueChange={setSummary}
            items={[
              { value: "daily", label: "Every morning" },
              { value: "weekly", label: "Every Monday" },
              { value: "never", label: "Never" },
            ]}
          />
        </Field>
        <div className="border-t-theme border-solid border-border pt-4">
          <Switch
            checked={paused}
            onCheckedChange={(checked) => {
              setPaused(checked);
              showToast({ title: checked ? "Notifications paused" : "Notifications are back on" });
            }}
          >
            Pause everything
          </Switch>
        </div>
      </div>
    </section>
  );
}

const projectName = "Website redesign";

function DeleteProject(): ReactElement {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [deleted, setDeleted] = useState(false);
  const restore = () => {
    setDeleted(false);
    showToast({ title: `${projectName} restored` });
  };
  return (
    <section
      aria-labelledby="delete-title"
      className="flex flex-wrap items-center justify-between gap-4 rounded-theme border-theme border-solid border-destructive-text p-5 @3xl:col-span-12"
    >
      <div className="min-w-0 flex-1 basis-64">
        <Heading level={2} size="sm" id="delete-title">
          {deleted ? `${projectName} is in the bin` : "Delete this project"}
        </Heading>
        <p className="mt-1 text-sm text-muted-foreground">
          {deleted
            ? "It stays there for 30 days, then it's gone for good."
            : `Removes ${projectName} with its 48 tasks and 12 files for everyone on the team.`}
        </p>
      </div>
      {deleted ? (
        <Button variant="secondary" onClick={restore}>
          Restore project
        </Button>
      ) : (
        <Button variant="destructive" onClick={() => setOpen(true)}>
          <Ico name="trash" />
          Delete project
        </Button>
      )}
      <Dialog
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setTyped("");
        }}
      >
        <DialogContent>
          <DialogTitle>Delete {projectName}?</DialogTitle>
          <DialogDescription>
            The project moves to the bin with its 48 tasks and 12 files. You can restore it for 30
            days.
          </DialogDescription>
          <Field label={`Type "${projectName}" to confirm`} className="mt-4">
            <Input
              value={typed}
              autoComplete="off"
              onChange={(event) => setTyped(event.target.value)}
            />
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary" />}>Keep project</DialogClose>
            <Button
              variant="destructive"
              disabled={typed.trim().toLowerCase() !== projectName.toLowerCase()}
              onClick={() => {
                setOpen(false);
                setTyped("");
                setDeleted(true);
                showToast({
                  title: `${projectName} deleted`,
                  action: { label: "Restore", onClick: restore },
                });
              }}
            >
              Delete project
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}

export function BasicBlocks(): ReactElement {
  return (
    <div className="grid items-start gap-6 @3xl:grid-cols-12 @3xl:gap-8">
      <SignIn />
      <Projects />
      <Invite />
      <Notifications />
      <DeleteProject />
    </div>
  );
}

/** A few of the blocks, for the home page. */
export function BasicSampler(): ReactElement {
  return (
    <div className="grid items-start gap-6 @3xl:grid-cols-12 @3xl:gap-8">
      <Projects />
      <Notifications />
    </div>
  );
}
