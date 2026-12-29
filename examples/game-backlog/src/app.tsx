import { useRef, useState } from "react";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Heading,
  IconButton,
  IconProvider,
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
  showToast,
  Tab,
  Tabs,
  TabsList,
  TabsPanel,
  Toaster,
} from "loadoutui";
import {
  Check,
  ChevronDown,
  CircleAlert,
  Clock,
  Ellipsis,
  type LucideIcon,
  Minus,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from "lucide-react";

import { GameDialog } from "./game-dialog";
import { type Game, platforms, type Status, statuses, useGames } from "./games";
import { LookPicker } from "./look-picker";

/** What the main button on a card does, by the list the game is on. */
const moves: Record<Status, { to: Status; label: string; Icon: LucideIcon }> = {
  playing: { to: "finished", label: "Mark finished", Icon: Check },
  next: { to: "playing", label: "Start playing", Icon: Play },
  finished: { to: "playing", label: "Play again", Icon: RotateCcw },
};

/** Lucide for the icons that components draw themselves. */
const icons = {
  check: Check,
  minus: Minus,
  close: X,
  alert: CircleAlert,
  chevronDown: ChevronDown,
};

const listIcons: Record<Status, LucideIcon> = { playing: Play, next: Clock, finished: Check };

const emptyTexts: Record<Status, string> = {
  playing: "You're not playing anything. Start a game from Up next.",
  next: "Nothing is waiting. Add a game you'd like to play.",
  finished: "Games you finish end up here.",
};

const labelOf = <Value extends string>(
  items: readonly { value: Value; label: string }[],
  value: Value,
) => items.find((item) => item.value === value)?.label ?? value;

export function App() {
  const { games, add, update, remove, restore } = useGames();
  const [tab, setTab] = useState<Status>("playing");
  // The game stays set while its dialog fades out, so the text doesn't change on the way.
  const [dialog, setDialog] = useState<{ open: boolean; game?: Game }>({ open: false });
  const panel = useRef<HTMLDivElement>(null);
  const close = () => setDialog((current) => ({ ...current, open: false }));

  // The card with the focused button is about to go, so focus the list it was on.
  const focusList = () => panel.current?.focus();

  function moveTo(game: Game, status: Status) {
    update(game.id, { status });
    showToast({
      title: `${game.title} moved to ${labelOf(statuses, status)}`,
      action: { label: "Undo", onClick: () => update(game.id, { status: game.status }) },
    });
    focusList();
  }

  function removeGame(game: Game) {
    const index = games.indexOf(game);
    remove(game.id);
    showToast({
      title: `${game.title} removed`,
      action: { label: "Undo", onClick: () => restore(game, index) },
    });
    focusList();
  }

  return (
    <IconProvider icons={icons}>
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-8 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Heading level={1}>Game backlog</Heading>
          <LookPicker />
        </header>
        <main>
          <Tabs value={tab} onValueChange={(value: Status) => setTab(value)}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <TabsList aria-label="Lists">
                {statuses.map(({ value, label }) => {
                  const Icon = listIcons[value];
                  return (
                    <Tab key={value} value={value}>
                      {/* On phones the names alone fill the row. */}
                      <Icon className="hidden size-4 sm:block" />
                      {label} ({games.filter((game) => game.status === value).length})
                    </Tab>
                  );
                })}
              </TabsList>
              <Button onClick={() => setDialog({ open: true })}>
                <Plus />
                Add game
              </Button>
            </div>
            {statuses.map(({ value }) => {
              const list = games.filter((game) => game.status === value);
              const move = moves[value];
              return (
                <TabsPanel key={value} value={value} ref={value === tab ? panel : null}>
                  {list.length === 0 && <p>{emptyTexts[value]}</p>}
                  <ul className="grid gap-6 sm:grid-cols-2">
                    {list.map((game) => (
                      <li key={game.id}>
                        <Card className="flex h-full flex-col">
                          <CardHeader>
                            <CardTitle render={<h2 />}>{game.title}</CardTitle>
                            <CardDescription>
                              {labelOf(platforms, game.platform)}
                              {game.coop && ", with someone"}
                            </CardDescription>
                          </CardHeader>
                          <CardContent className="grow">
                            {game.notes || <span className="text-muted-foreground">No notes</span>}
                          </CardContent>
                          <CardFooter>
                            <Menu>
                              <MenuTrigger
                                render={
                                  <IconButton
                                    variant="ghost"
                                    aria-label={`Options for ${game.title}`}
                                  >
                                    <Ellipsis />
                                  </IconButton>
                                }
                              />
                              <MenuContent>
                                <MenuItem onClick={() => setDialog({ open: true, game })}>
                                  <Pencil />
                                  Edit
                                </MenuItem>
                                {statuses
                                  .filter((status) => status.value !== value)
                                  .map((status) => {
                                    const Icon = listIcons[status.value];
                                    return (
                                      <MenuItem
                                        key={status.value}
                                        onClick={() => moveTo(game, status.value)}
                                      >
                                        <Icon />
                                        Move to {status.label}
                                      </MenuItem>
                                    );
                                  })}
                                <MenuSeparator />
                                <MenuItem destructive onClick={() => removeGame(game)}>
                                  <Trash2 />
                                  Remove
                                </MenuItem>
                              </MenuContent>
                            </Menu>
                            <Button variant="secondary" onClick={() => moveTo(game, move.to)}>
                              <move.Icon />
                              {move.label}
                            </Button>
                          </CardFooter>
                        </Card>
                      </li>
                    ))}
                  </ul>
                </TabsPanel>
              );
            })}
          </Tabs>
        </main>

        <GameDialog
          open={dialog.open}
          onClose={close}
          game={dialog.game}
          otherTitles={games.filter(({ id }) => id !== dialog.game?.id).map(({ title }) => title)}
          onSave={(details) => {
            if (dialog.game) update(dialog.game.id, details);
            else add(details);
            showToast({
              type: "success",
              title: `${details.title} saved to ${labelOf(statuses, details.status)}`,
            });
            setTab(details.status);
            close();
          }}
        />
        <Toaster />
      </div>
    </IconProvider>
  );
}
