// Retro game canvas: a pause menu. The blocks share one hero, so using a potion fills the HP bar.
import { clsx } from "clsx";
import { useState, type ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, IconButton } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Heading } from "@/components/ui/heading";
import { Input } from "@/components/ui/input";
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu";
import { Progress } from "@/components/ui/progress";
import { RadioGroup } from "@/components/ui/radio-group";
import { Tab, Tabs, TabsList, TabsPanel } from "@/components/ui/tabs";
import { showToast } from "@/components/ui/toast";

import { Ico, type IconName } from "../icons";

const statNames = { str: "Strength", dex: "Agility", int: "Wisdom", lck: "Luck" } as const;
type Stat = keyof typeof statNames;

interface Hero {
  level: number;
  hp: number;
  mp: number;
  xp: number;
  points: number;
  stats: Record<Stat, number>;
}
const MAX = { hp: 120, mp: 60, xp: 1000 } as const;
const startHero: Hero = {
  level: 12,
  hp: 74,
  mp: 31,
  xp: 640,
  points: 3,
  stats: { str: 14, dex: 17, int: 9, lck: 11 },
};

function Character({
  hero,
  setHero,
}: {
  hero: Hero;
  setHero: (update: (hero: Hero) => Hero) => void;
}): ReactElement {
  const change = (stat: Stat, by: number) =>
    setHero((current) => ({
      ...current,
      points: current.points - by,
      stats: { ...current.stats, [stat]: current.stats[stat] + by },
    }));
  const bars = [
    { name: "HP", value: hero.hp, max: MAX.hp },
    { name: "MP", value: hero.mp, max: MAX.mp },
    { name: "XP", value: hero.xp, max: MAX.xp },
  ];
  return (
    <Card className="@3xl:col-span-4 @3xl:row-span-2">
      <CardHeader>
        <CardTitle render={<h3 />}>Rowan</CardTitle>
        <p className="flex flex-wrap items-center gap-2">
          <Badge variant="primary">Level {hero.level}</Badge>
          <span className="text-sm text-muted-foreground">Ranger of the Low Marsh</span>
        </p>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex flex-col gap-3">
          {bars.map((bar) => (
            <div key={bar.name}>
              <div className="flex justify-between text-sm">
                <span className="font-medium">{bar.name}</span>
                <span className="tabular-nums">
                  {bar.value} / {bar.max}
                </span>
              </div>
              <Progress
                value={bar.value}
                max={bar.max}
                aria-label={bar.name}
                segments={12}
                className="mt-1"
              />
            </div>
          ))}
        </div>
        <div>
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-medium">Stats</h4>
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {hero.points} {hero.points === 1 ? "point" : "points"} to spend
            </p>
          </div>
          <ul className="mt-2 flex flex-col gap-2">
            {(Object.keys(statNames) as Stat[]).map((stat) => (
              <li
                key={stat}
                className="grid grid-cols-[minmax(0,1fr)_auto_3ch_auto] items-center gap-2"
              >
                <span className="wrap-anywhere">{statNames[stat]}</span>
                <IconButton
                  variant="secondary"
                  size="sm"
                  aria-label={`Lower ${statNames[stat]}`}
                  disabled={hero.stats[stat] <= startHero.stats[stat]}
                  onClick={() => change(stat, -1)}
                >
                  <Ico name="minus" />
                </IconButton>
                <span className="text-center font-medium tabular-nums">{hero.stats[stat]}</span>
                <IconButton
                  variant="secondary"
                  size="sm"
                  aria-label={`Raise ${statNames[stat]}`}
                  disabled={hero.points === 0}
                  onClick={() => change(stat, 1)}
                >
                  <Ico name="plus" />
                </IconButton>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

interface Item {
  id: string;
  name: string;
  icon: IconName;
  count: number;
  about: string;
  use?: { stat: "hp" | "mp"; amount: number };
  wearable?: boolean;
}
const startItems: Item[] = [
  {
    id: "potion",
    name: "Red potion",
    icon: "heart",
    count: 3,
    about: "Restores 30 HP",
    use: { stat: "hp", amount: 30 },
  },
  {
    id: "ether",
    name: "Spark ether",
    icon: "zap",
    count: 2,
    about: "Restores 20 MP",
    use: { stat: "mp", amount: 20 },
  },
  {
    id: "shield",
    name: "Oak shield",
    icon: "shield",
    count: 1,
    about: "Defence +4",
    wearable: true,
  },
  { id: "key", name: "Cellar key", icon: "key", count: 1, about: "Opens the keep's cellar" },
  { id: "map", name: "Map of the keep", icon: "map", count: 1, about: "Shows hidden rooms" },
  { id: "coins", name: "Gold", icon: "coins", count: 140, about: "Spend it at any shop" },
  { id: "star", name: "Star shard", icon: "star", count: 2, about: "The smith wants five" },
];
const BAG_SIZE = 12;

function Inventory({
  hero,
  setHero,
}: {
  hero: Hero;
  setHero: (update: (hero: Hero) => Hero) => void;
}): ReactElement {
  const [items, setItems] = useState(startItems);
  const [worn, setWorn] = useState<string[]>(["shield"]);
  const take = (id: string, all = false) =>
    setItems((list) =>
      list.flatMap((item) =>
        item.id !== id
          ? [item]
          : all || item.count <= 1
            ? []
            : [{ ...item, count: item.count - 1 }],
      ),
    );
  const use = (item: Item) => {
    if (!item.use) return;
    const { stat, amount } = item.use;
    if (hero[stat] >= MAX[stat]) {
      showToast({ title: `${stat.toUpperCase()} is already full` });
      return;
    }
    setHero((current) => ({ ...current, [stat]: Math.min(MAX[stat], current[stat] + amount) }));
    take(item.id);
    showToast({ type: "success", title: `Used ${item.name}`, description: item.about });
  };
  return (
    <Card className="@3xl:col-span-8">
      <CardHeader className="flex-row items-baseline justify-between">
        <CardTitle render={<h3 />}>Bag</CardTitle>
        <p className="text-sm text-muted-foreground">
          {items.length} of {BAG_SIZE} slots
        </p>
      </CardHeader>
      <CardContent>
        <ul className="grid grid-cols-4 gap-2 @lg:grid-cols-6">
          {Array.from({ length: BAG_SIZE }, (_, index) => {
            const item = items[index];
            const box =
              "relative flex aspect-square w-full items-center justify-center rounded-theme-sm border-theme border-solid";
            if (!item)
              return (
                <li
                  key={`empty-${index}`}
                  aria-hidden="true"
                  className={clsx(box, "border-border opacity-40")}
                />
              );
            const equipped = worn.includes(item.id);
            return (
              <li key={item.id}>
                <Menu>
                  <MenuTrigger
                    aria-label={`${item.name}${item.count > 1 ? `, ${item.count}` : ""}${equipped ? ", equipped" : ""}`}
                    className={clsx(
                      box,
                      "cursor-pointer focus-ring",
                      equipped
                        ? "border-ring bg-muted"
                        : "border-input bg-input-background hover:bg-muted",
                    )}
                  >
                    <Ico name={item.icon} className="size-6" />
                    {item.count > 1 && (
                      <span className="absolute right-1 bottom-0.5 text-xs font-medium tabular-nums">
                        {item.count}
                      </span>
                    )}
                    {equipped && (
                      <span className="absolute top-0.5 left-1 text-xs font-medium">E</span>
                    )}
                  </MenuTrigger>
                  <MenuContent>
                    <MenuGroup label={`${item.name}: ${item.about}`}>
                      {item.use && <MenuItem onClick={() => use(item)}>Use</MenuItem>}
                      {item.wearable && (
                        <MenuItem
                          onClick={() =>
                            setWorn((list) =>
                              equipped ? list.filter((id) => id !== item.id) : [...list, item.id],
                            )
                          }
                        >
                          {equipped ? "Take off" : "Equip"}
                        </MenuItem>
                      )}
                      <MenuItem
                        onClick={() => showToast({ title: item.name, description: item.about })}
                      >
                        Look at
                      </MenuItem>
                    </MenuGroup>
                    <MenuSeparator />
                    <MenuItem
                      destructive
                      onClick={() => {
                        take(item.id, true);
                        setWorn((list) => list.filter((id) => id !== item.id));
                        showToast({ title: `Dropped ${item.name}` });
                      }}
                    >
                      Drop
                    </MenuItem>
                  </MenuContent>
                </Menu>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}

interface Quest {
  id: string;
  title: string;
  from: string;
  reward: string;
  steps: { label: string; done: boolean }[];
}
const startQuests: Quest[] = [
  {
    id: "keep",
    title: "The sunken keep",
    from: "Warden Aldis",
    reward: "400 XP",
    steps: [
      { label: "Find the cellar key", done: true },
      { label: "Drain the lower hall", done: false },
      { label: "Light the three braziers", done: false },
    ],
  },
  {
    id: "smith",
    title: "A blade worth carrying",
    from: "Smith Odalys",
    reward: "Star blade",
    steps: [
      { label: "Bring five star shards", done: false },
      { label: "Bring 100 gold", done: true },
    ],
  },
  {
    id: "ferry",
    title: "Toll for the ferryman",
    from: "Old Benno",
    reward: "River pass",
    steps: [
      { label: "Catch a silver eel", done: true },
      { label: "Deliver it before dusk", done: true },
    ],
  },
];

const isDone = (quest: Quest) => quest.steps.every((step) => step.done);

function Quests(): ReactElement {
  const [quests, setQuests] = useState(startQuests);
  const active = quests.filter((quest) => !isDone(quest));
  const done = quests.filter(isDone);
  const toggle = (id: string, index: number, checked: boolean) => {
    const next = quests.map((quest) =>
      quest.id === id
        ? {
            ...quest,
            steps: quest.steps.map((step, at) =>
              at === index ? { ...step, done: checked } : step,
            ),
          }
        : quest,
    );
    setQuests(next);
    const quest = next.find((entry) => entry.id === id);
    if (quest && isDone(quest))
      showToast({
        type: "success",
        title: "Quest complete",
        description: `${quest.title}: ${quest.reward}`,
      });
  };
  return (
    <Card className="@3xl:col-span-8">
      <CardHeader>
        <CardTitle render={<h3 />}>Quest log</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="active">
          <TabsList aria-label="Quests">
            <Tab value="active">Active ({active.length})</Tab>
            <Tab value="done">Done ({done.length})</Tab>
          </TabsList>
          <TabsPanel value="active">
            {active.length === 0 && (
              <p className="text-muted-foreground">Nothing left to do. Rest at an inn.</p>
            )}
            <ul className="grid gap-5 @xl:grid-cols-2">
              {active.map((quest) => (
                <li key={quest.id}>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-medium">{quest.title}</h4>
                    <Badge variant="outline">{quest.reward}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">From {quest.from}</p>
                  <div className="mt-2 flex flex-col gap-2">
                    {quest.steps.map((step, index) => (
                      <Checkbox
                        key={step.label}
                        checked={step.done}
                        onCheckedChange={(checked) => toggle(quest.id, index, checked)}
                      >
                        {step.label}
                      </Checkbox>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </TabsPanel>
          <TabsPanel value="done">
            {done.length === 0 && <p className="text-muted-foreground">No quests finished yet.</p>}
            <ul className="flex flex-col gap-3">
              {done.map((quest) => (
                <li
                  key={quest.id}
                  className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3"
                >
                  <Ico name="check" />
                  <div className="min-w-0">
                    <p className="wrap-anywhere font-medium">{quest.title}</p>
                    <p className="wrap-anywhere text-sm text-muted-foreground">
                      Reward: {quest.reward}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      setQuests((list) =>
                        list.map((entry) =>
                          entry.id === quest.id
                            ? {
                                ...entry,
                                steps: entry.steps.map((step, at) =>
                                  at === 0 ? { ...step, done: false } : step,
                                ),
                              }
                            : entry,
                        ),
                      )
                    }
                  >
                    Reopen
                  </Button>
                </li>
              ))}
            </ul>
          </TabsPanel>
        </Tabs>
      </CardContent>
    </Card>
  );
}

function Scores({ hero }: { hero: Hero }): ReactElement {
  const [initials, setInitials] = useState("");
  const [scores, setScores] = useState([
    { name: "KAI", score: 98400, stage: "The spire" },
    { name: "MIA", score: 71250, stage: "Glass caverns" },
    { name: "BEN", score: 55900, stage: "Sunken keep" },
    { name: "ZOE", score: 12300, stage: "Low marsh" },
  ]);
  const mine =
    hero.level * 1000 +
    hero.xp * 10 +
    Object.values(hero.stats).reduce((sum, value) => sum + value, 0) * 100;
  const add = () => {
    const name = initials.trim().toUpperCase();
    if (!name) return;
    setScores((list) =>
      [...list.filter((row) => row.name !== name), { name, score: mine, stage: "Sunken keep" }]
        .toSorted((a, b) => b.score - a.score)
        .slice(0, 5),
    );
    setInitials("");
    showToast({
      type: "success",
      title: `${name} is on the board`,
      description: `${mine.toLocaleString("en")} points`,
    });
  };
  return (
    <section aria-labelledby="scores-title" className="@3xl:col-span-7">
      <div className="flex items-center gap-2">
        <Ico name="trophy" className="size-5" />
        <Heading level={3} id="scores-title">
          High scores
        </Heading>
      </div>
      <table className="mt-3 w-full text-left">
        <thead>
          <tr className="border-b-theme border-solid border-border text-sm text-muted-foreground">
            <th scope="col" className="w-10 py-2 font-medium">
              #
            </th>
            <th scope="col" className="py-2 font-medium">
              Name
            </th>
            <th scope="col" className="py-2 font-medium @max-md:hidden">
              Reached
            </th>
            <th scope="col" className="py-2 text-right font-medium">
              Score
            </th>
          </tr>
        </thead>
        <tbody>
          {scores.map((row, index) => (
            <tr key={row.name} className="border-b-theme border-solid border-border">
              <td className="py-2 tabular-nums">{index + 1}</td>
              <td className="py-2 font-medium">{row.name}</td>
              <td className="py-2 @max-md:hidden">{row.stage}</td>
              <td className="py-2 text-right tabular-nums">{row.score.toLocaleString("en")}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-sm text-muted-foreground">
        Your score so far is {mine.toLocaleString("en")}.
      </p>
      <form
        className="mt-2 flex flex-wrap items-end gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          add();
        }}
      >
        <Field label="Your initials" className="w-36">
          <Input
            value={initials}
            maxLength={3}
            autoComplete="off"
            onChange={(event) => setInitials(event.target.value)}
          />
        </Field>
        <Button type="submit" variant="secondary" disabled={!initials.trim()}>
          Add my score
        </Button>
      </form>
    </section>
  );
}

type Save = { hero: Hero; place: string; time: string } | null;

function Saves({
  hero,
  setHero,
}: {
  hero: Hero;
  setHero: (update: (hero: Hero) => Hero) => void;
}): ReactElement {
  const [slot, setSlot] = useState("1");
  const [confirm, setConfirm] = useState(false);
  const [saves, setSaves] = useState<Record<string, Save>>({
    "1": {
      hero: { ...startHero, level: 11, hp: 120, mp: 60, xp: 180, points: 0 },
      place: "Marsh gate",
      time: "11:02",
    },
    "2": {
      hero: { ...startHero, level: 7, hp: 52, mp: 12, xp: 905, points: 1 },
      place: "Old mill",
      time: "5:48",
    },
    "3": null,
  });
  const chosen = saves[slot] ?? null;
  const save = () => {
    setSaves((all) => ({ ...all, [slot]: { hero, place: "Sunken keep", time: "12:41" } }));
    setConfirm(false);
    showToast({ type: "success", title: `Saved to slot ${slot}` });
  };
  return (
    <Card className="@3xl:col-span-5">
      <CardHeader>
        <CardTitle render={<h3 />}>Save and load</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <RadioGroup
          aria-label="Save slot"
          value={slot}
          onValueChange={setSlot}
          items={Object.entries(saves).map(([id, entry]) => ({
            value: id,
            label: `Slot ${id}`,
            description: entry
              ? `Level ${entry.hero.level}, ${entry.place}, ${entry.time} played`
              : "Empty",
          }))}
        />
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => (chosen ? setConfirm(true) : save())}>
            <Ico name="save" />
            Save
          </Button>
          <Button
            variant="secondary"
            disabled={!chosen}
            onClick={() => {
              if (!chosen) return;
              setHero(() => chosen.hero);
              showToast({
                title: `Loaded slot ${slot}`,
                description: `Level ${chosen.hero.level}, ${chosen.place}`,
              });
            }}
          >
            <Ico name="download" />
            Load
          </Button>
        </div>
      </CardContent>
      <Dialog open={confirm} onOpenChange={(next) => setConfirm(next)}>
        <DialogContent>
          <DialogTitle>Overwrite slot {slot}?</DialogTitle>
          <DialogDescription>
            The save from {chosen?.place} at level {chosen?.hero.level} will be replaced.
          </DialogDescription>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
            <Button onClick={save}>Overwrite</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

export function RetroBlocks(): ReactElement {
  const [hero, setHeroState] = useState(startHero);
  const setHero = (update: (hero: Hero) => Hero) => setHeroState(update);
  return (
    <div>
      <header className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b-theme border-solid border-border pb-4">
        <div>
          <Heading level={2} size="xl">
            Paused
          </Heading>
          <p className="text-muted-foreground">Emberfall, chapter 3: The sunken keep</p>
        </div>
        <p className="flex items-center gap-2 tabular-nums">
          <Ico name="clock" />
          12:41 played
        </p>
      </header>
      <div className="grid items-start gap-6 @3xl:grid-cols-12 @3xl:gap-8">
        <Character hero={hero} setHero={setHero} />
        <Inventory hero={hero} setHero={setHero} />
        <Quests />
        <Scores hero={hero} />
        <Saves hero={hero} setHero={setHero} />
      </div>
    </div>
  );
}

/** A few of the blocks, for the home page. */
export function RetroSampler(): ReactElement {
  const [hero, setHero] = useState(startHero);
  return (
    <div className="grid items-start gap-6 @3xl:grid-cols-12 @3xl:gap-8">
      <Character hero={hero} setHero={setHero} />
      <Inventory hero={hero} setHero={setHero} />
      <Quests />
    </div>
  );
}
