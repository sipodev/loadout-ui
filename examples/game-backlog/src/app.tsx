import { useRef, useState } from "react";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Tab,
  Tabs,
  TabsList,
  TabsPanel,
} from "loadoutui";

import { GameDialog, RemoveDialog } from "./game-dialog";
import { type Game, platforms, type Status, statuses, useGames } from "./games";
import { LookPicker } from "./look-picker";

/** What the main button on a card does, by the list the game is on. */
const moves: Record<Status, { to: Status; label: string }> = {
  playing: { to: "finished", label: "Mark finished" },
  next: { to: "playing", label: "Start playing" },
  finished: { to: "playing", label: "Play again" },
};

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
  const { games, add, update, remove } = useGames();
  const [tab, setTab] = useState<Status>("playing");
  const [message, setMessage] = useState("");
  // The game stays set while its dialog fades out, so the text doesn't change on the way.
  const [dialog, setDialog] = useState<{ kind: "edit" | "remove"; open: boolean; game?: Game }>({
    kind: "edit",
    open: false,
  });
  const panel = useRef<HTMLDivElement>(null);
  const close = () => setDialog((current) => ({ ...current, open: false }));

  function leaveList(text: string) {
    setMessage(text);
    // The card with the focused button is about to go, so focus the list it was on.
    panel.current?.focus();
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-8 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-(weight:--ui-display-weight) tracking-(--ui-display-tracking)">
          Game backlog
        </h1>
        <LookPicker />
      </header>
      <main>
        <Tabs value={tab} onValueChange={(value: Status) => setTab(value)}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <TabsList aria-label="Lists">
              {statuses.map(({ value, label }) => (
                <Tab key={value} value={value}>
                  {label} ({games.filter((game) => game.status === value).length})
                </Tab>
              ))}
            </TabsList>
            <Button onClick={() => setDialog({ kind: "edit", open: true })}>Add game</Button>
          </div>
          <output className="min-h-6 text-sm text-muted-foreground">{message}</output>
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
                          <Button
                            variant="ghost"
                            aria-label={`Remove ${game.title}`}
                            onClick={() => setDialog({ kind: "remove", open: true, game })}
                          >
                            Remove
                          </Button>
                          <Button
                            variant="ghost"
                            aria-label={`Edit ${game.title}`}
                            onClick={() => setDialog({ kind: "edit", open: true, game })}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="secondary"
                            onClick={() => {
                              update(game.id, { status: move.to });
                              leaveList(`${game.title} moved to ${labelOf(statuses, move.to)}.`);
                            }}
                          >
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
        open={dialog.open && dialog.kind === "edit"}
        onClose={close}
        game={dialog.game}
        otherTitles={games.filter(({ id }) => id !== dialog.game?.id).map(({ title }) => title)}
        onSave={(details) => {
          if (dialog.game) update(dialog.game.id, details);
          else add(details);
          setMessage(`${details.title} saved to ${labelOf(statuses, details.status)}.`);
          setTab(details.status);
          close();
        }}
      />
      <RemoveDialog
        open={dialog.open && dialog.kind === "remove"}
        title={dialog.game?.title ?? ""}
        onClose={close}
        onRemove={() => {
          if (!dialog.game) return;
          remove(dialog.game.id);
          leaveList(`${dialog.game.title} removed.`);
          close();
        }}
      />
    </div>
  );
}
