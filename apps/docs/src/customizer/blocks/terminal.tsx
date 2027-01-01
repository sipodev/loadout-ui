// Terminal canvas: panes of a server console, drawn edge to edge with shared borders.
import { clsx } from "clsx";
import { useEffect, useState, type ReactElement, type ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Form, FormActions, FormSubmit } from "@/components/ui/form";
import { Heading } from "@/components/ui/heading";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { RadioGroup } from "@/components/ui/radio-group";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { showToast } from "@/components/ui/toast";

import { Ico, type IconName } from "../icons";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function Pane({
  title,
  icon,
  note,
  className,
  children,
}: {
  title: string;
  icon: IconName;
  note?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const id = `pane-${title.replace(/\W+/g, "-")}`;
  return (
    <section
      aria-labelledby={id}
      className={clsx("flex min-w-0 flex-col bg-background", className)}
    >
      <div className="flex min-h-9 shrink-0 items-center gap-2 py-1 border-b-theme border-solid border-border bg-muted px-3 text-muted-foreground">
        <Ico name={icon} />
        <Heading level={3} id={id} className="min-w-0 flex-1 wrap-anywhere text-base">
          {title}
        </Heading>
        {note && <span className="shrink-0 text-sm">{note}</span>}
      </div>
      <div className="min-w-0 flex-1 p-4">{children}</div>
    </section>
  );
}

function Login(): ReactElement {
  const [user, setUser] = useState<string | null>(null);
  return (
    <Pane title="login" icon="lock" note="tty1" className="@3xl:col-span-4">
      {user ? (
        <div className="flex flex-col gap-3">
          <p>
            Logged in as <span className="font-medium">{user}</span>
          </p>
          <p className="text-sm text-muted-foreground">
            Last login: Tue 29 Dec 19:41 from 10.0.4.17
          </p>
          <Button variant="secondary" className="self-start" onClick={() => setUser(null)}>
            Log out
          </Button>
        </div>
      ) : (
        <Form<{ user: string; password: string }>
          onFormSubmit={async (values) => {
            await wait(600);
            if (values.password.length < 6)
              return { password: "Access denied. Use 6 characters or more." };
            setUser(values.user);
            showToast({ type: "success", title: `Session opened for ${values.user}` });
            return undefined;
          }}
        >
          <p className="text-sm text-muted-foreground">harbor-prod-01, authorised users only.</p>
          <Field name="user" label="User">
            <Input required autoComplete="off" defaultValue="ops" />
          </Field>
          <Field name="password" label="Password">
            <Input type="password" required autoComplete="off" />
          </Field>
          <FormActions>
            <FormSubmit>Log in</FormSubmit>
          </FormActions>
        </Form>
      )}
    </Pane>
  );
}

const steps = [
  "Build image",
  "Run 412 tests",
  "Push to registry",
  "Migrate database",
  "Switch traffic",
] as const;

function Deploy(): ReactElement {
  const [done, setDone] = useState(2);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      const next = done + 1;
      setDone(next);
      if (next >= steps.length) {
        setRunning(false);
        showToast({
          type: "success",
          title: "Deploy finished",
          description: "api v4.18.2 is live in eu-west-1.",
        });
      }
    }, 1100);
    return () => window.clearTimeout(timer);
  }, [running, done]);
  const finished = done >= steps.length;
  return (
    <Pane
      title="deploy api v4.18.2"
      icon="play"
      note={finished ? "done" : running ? "running" : "paused"}
      className="@3xl:col-span-8"
    >
      <div className="flex items-center gap-3">
        <Progress value={done} max={steps.length} aria-label="Deploy progress" segments={20} />
        <span className="w-12 shrink-0 text-right tabular-nums">
          {Math.round((done / steps.length) * 100)}%
        </span>
      </div>
      <ol className="mt-4 flex flex-col gap-1.5" aria-live="polite">
        {steps.map((step, index) => {
          const state = index < done ? "ok" : index === done && running ? "run" : "wait";
          return (
            <li key={step} className="grid grid-cols-[6ch_minmax(0,1fr)] gap-2">
              <span
                className={clsx(
                  state === "run" && "font-medium",
                  state === "wait" && "text-muted-foreground",
                )}
              >
                [{state}]
              </span>
              <span className={clsx("wrap-anywhere", state === "wait" && "text-muted-foreground")}>
                {step}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="mt-4 flex flex-wrap gap-3">
        {finished ? (
          <Button
            onClick={() => {
              setDone(0);
              setRunning(true);
            }}
          >
            <Ico name="reload" />
            Deploy again
          </Button>
        ) : (
          <Button onClick={() => setRunning(!running)}>
            <Ico name="play" />
            {running ? "Pause" : done === 0 ? "Start deploy" : "Resume deploy"}
          </Button>
        )}
        <Button
          variant="destructive"
          disabled={done === 0 && !running}
          onClick={() => {
            setRunning(false);
            setDone(0);
            showToast({
              type: "error",
              title: "Deploy rolled back",
              description: "api v4.18.1 keeps serving traffic.",
            });
          }}
        >
          Roll back
        </Button>
      </div>
    </Pane>
  );
}

type Health = "up" | "slow" | "down" | "restarting";
const healthBadge = {
  up: "primary",
  slow: "secondary",
  down: "destructive",
  restarting: "outline",
} as const;

function Services(): ReactElement {
  const [services, setServices] = useState<{ name: string; health: Health; latency: string }[]>([
    { name: "api", health: "up", latency: "41 ms" },
    { name: "worker", health: "slow", latency: "930 ms" },
    { name: "postgres", health: "up", latency: "3 ms" },
    { name: "redis", health: "down", latency: "none" },
    { name: "cdn", health: "up", latency: "18 ms" },
  ]);
  const setHealth = (name: string, health: Health, latency?: string) =>
    setServices((list) =>
      list.map((item) =>
        item.name === name ? { ...item, health, latency: latency ?? item.latency } : item,
      ),
    );
  const restart = async (name: string) => {
    setHealth(name, "restarting");
    await wait(1400);
    setHealth(name, "up", name === "redis" ? "1 ms" : name === "worker" ? "120 ms" : undefined);
    showToast({ type: "success", title: `${name} restarted` });
  };
  const up = services.filter((item) => item.health === "up").length;
  return (
    <Pane
      title="services"
      icon="server"
      note={`${up}/${services.length} up`}
      className="@3xl:col-span-5"
    >
      <ul className="flex flex-col">
        {services.map((item) => (
          <li
            key={item.name}
            className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 border-b-theme border-solid border-border py-2 first:pt-0 last:border-b-0 last:pb-0"
          >
            <div className="min-w-0">
              <p className="wrap-anywhere font-medium">{item.name}</p>
              <p className="wrap-anywhere text-sm text-muted-foreground">{item.latency}</p>
            </div>
            <Badge variant={healthBadge[item.health]}>{item.health}</Badge>
            <Button
              variant="secondary"
              size="sm"
              loading={item.health === "restarting"}
              aria-label={`Restart ${item.name}`}
              onClick={() => void restart(item.name)}
            >
              Restart
            </Button>
          </li>
        ))}
      </ul>
    </Pane>
  );
}

type Level = "info" | "warn" | "error";
interface Line {
  time: string;
  level: Level;
  text: string;
}
const startLines: Line[] = [
  { time: "19:52:01", level: "info", text: "api GET /v1/projects 200 41ms" },
  { time: "19:52:03", level: "info", text: "worker picked up job export-7741" },
  { time: "19:52:04", level: "warn", text: "worker queue depth 1280, above 1000" },
  { time: "19:52:09", level: "error", text: "redis ECONNREFUSED 10.0.2.9:6379" },
  { time: "19:52:09", level: "warn", text: "api cache miss, falling back to postgres" },
  { time: "19:52:12", level: "info", text: "api POST /v1/invites 201 88ms" },
  { time: "19:52:15", level: "error", text: "worker job export-7741 failed after 3 tries" },
  { time: "19:52:18", level: "info", text: "cdn purge /assets/* done" },
];
const liveLines: Omit<Line, "time">[] = [
  { level: "info", text: "api GET /v1/health 200 2ms" },
  { level: "warn", text: "postgres slow query 812ms on tasks" },
  { level: "info", text: "worker picked up job digest-0193" },
  { level: "error", text: "redis ECONNREFUSED 10.0.2.9:6379" },
];
const levels = [
  { value: "all", label: "All levels" },
  { value: "info", label: "Info" },
  { value: "warn", label: "Warn" },
  { value: "error", label: "Error" },
] as const;

function Logs(): ReactElement {
  const [level, setLevel] = useState<(typeof levels)[number]["value"]>("all");
  const [query, setQuery] = useState("");
  const [live, setLive] = useState(false);
  const [lines, setLines] = useState(startLines);
  useEffect(() => {
    if (!live) return;
    let count = 0;
    const timer = window.setInterval(() => {
      const next = liveLines[count % liveLines.length];
      count += 1;
      if (!next) return;
      const seconds = String(20 + ((count * 3) % 40)).padStart(2, "0");
      setLines((list) => [...list, { ...next, time: `19:53:${seconds}` }].slice(-40));
    }, 1500);
    return () => window.clearInterval(timer);
  }, [live]);
  const shown = lines.filter(
    (line) =>
      (level === "all" || line.level === level) &&
      line.text.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <Pane title="logs" icon="terminal" note={`${shown.length} lines`} className="@3xl:col-span-7">
      <div className="flex flex-wrap items-end gap-3">
        <Field label="Level" className="w-40">
          <Select items={levels} value={level} onValueChange={setLevel} />
        </Field>
        <Field label="Contains" className="min-w-32 flex-1">
          <Input
            value={query}
            autoComplete="off"
            placeholder="redis"
            onChange={(event) => setQuery(event.target.value)}
          />
        </Field>
        <Switch checked={live} onCheckedChange={setLive} className="mb-2 self-end">
          Live tail
        </Switch>
      </div>
      <section
        tabIndex={0}
        aria-label="Log lines"
        className="mt-4 h-56 overflow-y-auto border-theme border-solid border-border bg-surface p-3 text-sm focus-ring"
      >
        <ol className="flex flex-col gap-1">
          {shown.map((line, index) => (
            <li
              key={`${line.time}-${index}`}
              className="grid grid-cols-[auto_5ch_minmax(0,1fr)] gap-2"
            >
              <span className="text-muted-foreground tabular-nums">{line.time}</span>
              <span
                className={clsx(
                  line.level === "error" && "text-destructive-text",
                  line.level === "info" && "text-muted-foreground",
                )}
              >
                {line.level}
              </span>
              <span className="break-words">{line.text}</span>
            </li>
          ))}
          {shown.length === 0 && <li className="text-muted-foreground">No lines match.</li>}
        </ol>
      </section>
    </Pane>
  );
}

const regions = [
  { value: "eu-west-1", label: "eu-west-1 (Ireland)" },
  { value: "us-east-1", label: "us-east-1 (Virginia)" },
  { value: "ap-south-1", label: "ap-south-1 (Mumbai)" },
] as const;

function Config(): ReactElement {
  const [version, setVersion] = useState(0);
  return (
    <Pane title="config /etc/harbor/api.conf" icon="settings" className="@3xl:col-span-12">
      <Form<{ host: string; port: string }>
        key={version}
        onFormSubmit={async (values) => {
          await wait(500);
          showToast({
            type: "success",
            title: "Configuration applied",
            description: `${values.host}:${values.port} reloads in 5 seconds.`,
          });
        }}
      >
        <div className="grid gap-4 @xl:grid-cols-2 @4xl:grid-cols-3">
          <Field name="host" label="Hostname">
            <Input required autoComplete="off" defaultValue="api.harbor.internal" />
          </Field>
          <Field
            name="port"
            label="Port"
            description="From 1 to 65535."
            validate={(value) => {
              const port = Number(value);
              return Number.isInteger(port) && port >= 1 && port <= 65535
                ? null
                : "Use a whole number from 1 to 65535.";
            }}
          >
            <Input required inputMode="numeric" autoComplete="off" defaultValue="8443" />
          </Field>
          <Field name="region" label="Region">
            <Select items={regions} defaultValue="eu-west-1" />
          </Field>
          <Field name="level" label="Log level">
            <RadioGroup
              defaultValue="info"
              items={[
                { value: "debug", label: "debug" },
                { value: "info", label: "info" },
                { value: "error", label: "error" },
              ]}
            />
          </Field>
          <Field
            name="env"
            label="Environment"
            description="One NAME=value on each line."
            className="@xl:col-span-2 @4xl:col-span-2"
          >
            <Textarea
              rows={4}
              spellCheck={false}
              defaultValue={"NODE_ENV=production\nPOOL_SIZE=24\nREQUEST_TIMEOUT=30s"}
            />
          </Field>
        </div>
        <Checkbox name="tls" defaultChecked>
          Require TLS 1.3
        </Checkbox>
        <FormActions>
          <FormSubmit>Apply</FormSubmit>
          <Button variant="ghost" onClick={() => setVersion(version + 1)}>
            Discard changes
          </Button>
        </FormActions>
      </Form>
    </Pane>
  );
}

export function TerminalBlocks(): ReactElement {
  return (
    <div>
      <header className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <Heading level={2} size="md">
          ops@harbor-prod-01
        </Heading>
        <p className="text-sm text-muted-foreground">up 41 days, load 0.42 0.38 0.35</p>
      </header>
      <div className="grid gap-px border-theme border-solid border-border bg-border @3xl:grid-cols-12">
        <Login />
        <Deploy />
        <Services />
        <Logs />
        <Config />
      </div>
    </div>
  );
}

/** A few of the blocks, for the home page. */
export function TerminalSampler(): ReactElement {
  return (
    <div className="grid gap-px border-theme border-solid border-border bg-border @3xl:grid-cols-12">
      <Login />
      <Deploy />
      <Services />
      <Logs />
    </div>
  );
}
