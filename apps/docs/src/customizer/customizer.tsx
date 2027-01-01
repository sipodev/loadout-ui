import {
  type ReactElement,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import { clsx } from "clsx";
import { Button, ButtonLink, IconButton } from "@/components/ui/button";
import { IconProvider } from "@/components/ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu";
import { Toaster } from "@/components/ui/toast";
import { Tooltip } from "@/components/ui/tooltip";
import { decodeLoadout, encodeLoadout, type Loadout } from "loadoutui/loadout";
import type { ThemeId } from "loadoutui/themes";
import { Ellipsis, Redo2, RotateCcw, Shuffle, Undo2, X } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router";

import { HeaderMenu } from "../site/header-menu";
import { Logo } from "../site/logo";
import { BasicBlocks } from "./blocks/basic";
import { RetroBlocks } from "./blocks/retro";
import { TerminalBlocks } from "./blocks/terminal";
import "./customizer.css";
import {
  equippedIn,
  gear,
  type GearSlot,
  isSame,
  type Item,
  labelOfSlot,
  randomLoadout,
  standardLoadout,
  themeOf,
  withTheme,
} from "./gear";
import { frame, GearItem } from "./gear-item";
import { IconPackageContext, iconSets } from "./icons";
import { Lamp } from "./lamp";
import { Leaders } from "./leaders";
import { LoadoutTabs } from "./loadout-tabs";
import { Rig } from "./rig";
import { parts, rigLeaders } from "./rig-leaders";
import { reducer, restoreLoadouts, saveLoadouts, type State } from "./saved-loadouts";
import { pageScopeOf, scopeOf, takeOff, wear } from "./scope";
import { Stats } from "./stats";
import { TakeHome } from "./take-home";
import { ThemePicker } from "./theme-picker";
import { Tray } from "./tray";
import { usePopupScope } from "./use-popup-scope";
import { useShortcuts } from "./use-shortcuts";
import { useWide } from "./use-wide";

const blocks: Record<ThemeId, () => ReactElement> = {
  basic: BasicBlocks,
  retro: RetroBlocks,
  terminal: TerminalBlocks,
};

/** How much larger the rig is than in a project. Each fills the stage at the largest text size. */
const rigZoom: Record<ThemeId, number> = { basic: 1.4, retro: 1.3, terminal: 1.25 };

/** The saved loadouts, with the one from the page's address equipped in the active one. */
function start(code: string | null): { state: State; message?: "invalid" | "opened" } {
  const state = restoreLoadouts();
  if (code === null) return { state };
  const loadout = decodeLoadout(code);
  if (!loadout) return { state, message: "invalid" };
  const next = reducer(state, { type: "change", loadout });
  return next === state ? { state } : { state: next, message: "opened" };
}

export function Customizer(): ReactElement {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [first] = useState(() => start(searchParams.get("custom")));
  const [state, dispatch] = useReducer(reducer, first.state);
  const [message, setMessage] = useState(first.message);
  const [fieldTest, setFieldTest] = useState(searchParams.get("view") === "field");
  const [slot, setSlot] = useState<GearSlot>("titleFont");
  const [menuOpen, setMenuOpen] = useState(false);
  const [trayOpen, setTrayOpen] = useState(false);
  const [tried, setTried] = useState<Item>();
  const [dragged, setDragged] = useState<Item>();
  const [equipped, setEquipped] = useState<{ slot: GearSlot; count: number }>();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const isWide = useWide();
  const stage = useRef<HTMLDivElement>(null);

  const saved = state.saved[state.active];
  if (!saved) throw new Error("There is always an active loadout");
  const loadout = saved.present;
  const shown = tried?.loadout ?? loadout;
  const code = encodeLoadout(loadout);

  const page = useMemo(() => pageScopeOf(loadout), [loadout]);
  const canvas = useMemo(
    () => scopeOf(shown, isWide && !fieldTest ? rigZoom[shown.theme] : 1),
    [shown, isWide, fieldTest],
  );
  usePopupScope(canvas);

  // The whole page wears the loadout.
  useLayoutEffect(() => {
    wear(document.documentElement, page);
    return () => takeOff(document.documentElement);
  }, [page]);

  useEffect(() => saveLoadouts(state), [state]);

  useEffect(() => {
    const search = new URLSearchParams({ custom: code, ...(fieldTest && { view: "field" }) });
    void navigate({ search: search.toString() }, { replace: true, preventScrollReset: true });
  }, [code, fieldTest, navigate]);

  const change = useCallback((next: Loadout, key?: string) => {
    setMessage(undefined);
    setTried(undefined);
    dispatch({ type: "change", loadout: next, ...(key !== undefined && { key }) });
  }, []);

  function equip(item: Item) {
    change(item.loadout);
    setEquipped({ slot, count: (equipped?.count ?? 0) + 1 });
    setAnnouncement(`${labelOfSlot(slot)}: ${item.label} equipped`);
  }

  function pickTheme(theme: ThemeId) {
    if (theme === loadout.theme) return;
    change(withTheme(loadout, theme));
    setAnnouncement(`${themeOf(theme).label} with its standard gear`);
  }

  const switchTo = useCallback((index: number) => {
    setMessage(undefined);
    setTried(undefined);
    dispatch({ type: "switch", index });
  }, []);

  const showFieldTest = useCallback((show: boolean) => {
    setFieldTest(show);
    setTried(undefined);
    setTrayOpen(false);
  }, []);

  useShortcuts((key) => {
    if (key === "f") showFieldTest(!fieldTest);
    if (["1", "2", "3"].includes(key)) switchTo(Number(key) - 1);
  });

  const standard = standardLoadout(loadout.theme, loadout.mode);
  const actions = [
    { label: "Random gear", icon: Shuffle, run: () => change(randomLoadout(loadout)) },
    {
      label: "Undo",
      icon: Undo2,
      disabled: saved.past.length === 0,
      run: () => dispatch({ type: "undo" }),
    },
    {
      label: "Redo",
      icon: Redo2,
      disabled: saved.future.length === 0,
      run: () => dispatch({ type: "redo" }),
    },
    {
      label: "Reset",
      icon: RotateCcw,
      disabled: isSame(loadout, standard),
      run: () => change(standard),
    },
  ];

  const lamp = <Lamp loadout={loadout} onChange={change} compact />;

  const slotButton = ({ id, label }: (typeof gear)[number]) => {
    const open = id === slot;
    const canDrop = open && dragged !== undefined;
    return (
      <button
        key={id}
        type="button"
        aria-pressed={open}
        onClick={() => setSlot(id)}
        onDragOver={(event) => canDrop && event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          if (dragged) equip(dragged);
          setDragged(undefined);
        }}
        className="flex min-w-0 cursor-pointer flex-col items-center gap-1 rounded-theme text-xs leading-tight focus-ring max-lg:flex-1 lg:w-32 lg:gap-1.5"
      >
        <span
          data-slot={id}
          className={frame(
            open,
            clsx(
              "h-12 w-full overflow-hidden text-[3.25rem] lg:size-28 lg:text-[7rem]",
              canDrop && "border-dashed",
            ),
          )}
        >
          <span
            key={equipped?.slot === id ? equipped.count : 0}
            className={clsx("inline-flex", equipped?.slot === id && "gear-snap")}
          >
            <GearItem slot={id} loadout={loadout} />
          </span>
        </span>
        <span className="text-muted-foreground max-lg:text-[0.6875rem]">{label}</span>
        <span className="text-[0.8125rem] font-medium max-lg:sr-only">
          {equippedIn(id, loadout)}
        </span>
      </button>
    );
  };

  const codeText = (
    <p className="inline-block rounded-theme-sm border border-dashed border-input px-2 py-1.5 font-mono leading-none font-medium tracking-[0.14em] select-all">
      <span className="sr-only">Loadout code </span>
      {code}
    </p>
  );
  const getCode = <Button onClick={() => setDialogOpen(true)}>Get the code</Button>;

  const tabs = (stacked: boolean) => (
    <LoadoutTabs
      state={state}
      onSwitch={switchTo}
      onRename={(index, name) => dispatch({ type: "rename", index, name })}
      stacked={stacked}
    />
  );

  const moreActions = (
    <Menu>
      <MenuTrigger
        render={
          <IconButton variant="secondary" aria-label="More actions">
            <Ellipsis />
          </IconButton>
        }
      />
      <MenuContent side="top" align="end">
        {actions.map(({ label, icon: Icon, disabled = false, run }) => (
          <MenuItem key={label} disabled={disabled} onClick={run}>
            <Icon />
            {label}
          </MenuItem>
        ))}
      </MenuContent>
    </Menu>
  );

  const Blocks = blocks[shown.theme];
  const showTray = !fieldTest || trayOpen;

  return (
    <IconPackageContext value={shown.icons}>
      <IconProvider icons={iconSets[shown.icons]}>
        <div className="flex h-dvh flex-col overflow-hidden [--font-mono:'IBM_Plex_Mono',monospace]">
          <header className="flex h-14 shrink-0 items-center gap-2 border-b-theme border-border bg-surface px-2 text-surface-foreground sm:px-4 lg:gap-3">
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2 rounded-theme-sm px-1 font-semibold focus-ring"
            >
              <Logo className="size-8 shrink-0" />
              <span className="max-lg:sr-only">Loadout UI</span>
            </Link>
            <h1 className="mr-auto min-w-0 truncate max-[22rem]:sr-only border-l border-border pl-2 lg:mr-2 lg:shrink-0 lg:pl-3">
              Customizer
            </h1>
            <div className="mr-auto min-w-0 max-lg:hidden">{tabs(false)}</div>
            <fieldset aria-label="View" className="flex min-w-0 gap-1 lg:shrink-0">
              {[false, true].map((view) => (
                <Button
                  key={String(view)}
                  variant={view === fieldTest ? "secondary" : "ghost"}
                  size="sm"
                  className="min-w-0 max-lg:shrink max-lg:overflow-hidden max-lg:px-2"
                  aria-pressed={view === fieldTest}
                  aria-keyshortcuts="F"
                  title="Press F to switch between loadout and field test"
                  onClick={() => showFieldTest(view)}
                >
                  {view ? "Field test" : "Loadout"}
                </Button>
              ))}
            </fieldset>
            <nav aria-label="Main" className="flex shrink-0 gap-1 max-lg:hidden">
              <ButtonLink variant="ghost" size="sm" render={<Link to="/docs" />}>
                Docs
              </ButtonLink>
              <ButtonLink variant="ghost" size="sm" render={<Link to="/components" />}>
                Components
              </ButtonLink>
            </nav>
            <HeaderMenu open={menuOpen} onOpenChange={setMenuOpen}>
              <nav aria-label="Main" className="flex flex-col gap-1">
                {[
                  { to: "/docs", label: "Docs" },
                  { to: "/components", label: "Components" },
                ].map(({ to, label }) => (
                  <ButtonLink
                    key={to}
                    variant="ghost"
                    size="sm"
                    className="h-10 justify-start"
                    render={<Link to={to} />}
                  >
                    {label}
                  </ButtonLink>
                ))}
              </nav>
              <div className="border-t-theme border-border pt-4">{tabs(true)}</div>
            </HeaderMenu>
          </header>

          {message && (
            <div className="flex shrink-0 items-center gap-3 border-b-theme border-border bg-muted px-4 py-1.5 text-sm">
              <output className="grow">
                {message === "invalid"
                  ? "This link has no valid loadout, so you see your own."
                  : `The loadout from this link is now in ${saved.name}, in place of what you had there.`}
              </output>
              {message === "opened" && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    dispatch({ type: "undo" });
                    setMessage(undefined);
                  }}
                >
                  Undo
                </Button>
              )}
              <IconButton
                variant="ghost"
                size="sm"
                aria-label="Close message"
                onClick={() => setMessage(undefined)}
              >
                <X />
              </IconButton>
            </div>
          )}

          {fieldTest ? (
            <main
              data-canvas
              {...canvas.attributes}
              style={canvas.style}
              className="@container min-h-0 grow overflow-y-auto bg-background font-body text-base text-foreground"
            >
              <div className="mx-auto max-w-[76rem] p-4 @3xl:p-8">
                <Blocks />
              </div>
            </main>
          ) : (
            <main
              className={clsx(
                "min-h-0 grow overflow-x-hidden overflow-y-auto",
                // Basic's page and cards are both white, so the stage gets a tint.
                loadout.theme === "basic" && "bg-muted",
              )}
            >
              <div
                ref={stage}
                className="relative mx-auto flex min-h-full max-w-[72rem] flex-col gap-3 p-3 lg:gap-4 lg:px-6 lg:py-4"
              >
                <div className="flex items-center gap-2 max-lg:order-2 lg:justify-center">
                  <ThemePicker loadout={loadout} onPick={pickTheme} />
                  <div className="lg:absolute lg:top-8 lg:right-6">{lamp}</div>
                </div>
                <div className="flex grow items-center justify-between max-lg:contents">
                  <div className="flex gap-1.5 max-lg:order-3 lg:flex-col lg:gap-3">
                    {gear.filter(({ side }) => isWide === false || side === "left").map(slotButton)}
                  </div>
                  <div
                    data-canvas
                    {...canvas.attributes}
                    style={canvas.style}
                    className="flex justify-center font-body text-base text-foreground max-lg:order-1 max-lg:py-2"
                  >
                    <Rig theme={shown.theme} />
                  </div>
                  {isWide && (
                    <div className="flex flex-col gap-3">
                      {gear.filter(({ side }) => side === "right").map(slotButton)}
                    </div>
                  )}
                </div>
                {!isWide && (
                  <Stats
                    loadout={loadout}
                    shown={shown}
                    className="order-4 rounded-theme border-theme border-border bg-surface text-surface-foreground"
                  />
                )}
                <Leaders
                  stage={stage}
                  leaders={rigLeaders}
                  body="rig"
                  marks={parts[slot]}
                  active={slot}
                  withLines={isWide}
                  equipped={equipped}
                />
              </div>
            </main>
          )}

          <footer className="shrink-0 border-t-theme border-border bg-surface text-surface-foreground">
            {showTray && (
              <div className="flex divide-x-(length:--ui-border-width) divide-border lg:h-53">
                <Tray
                  key={`${slot} ${loadout.theme}`}
                  slot={slot}
                  loadout={loadout}
                  onTry={setTried}
                  onEquip={equip}
                  onDrag={setDragged}
                  onColor={(color) => change({ ...loadout, palette: "custom", color }, "color")}
                />
                {isWide && <Stats loadout={loadout} shown={shown} className="w-60 shrink-0" />}
                {isWide && !fieldTest && (
                  <section
                    aria-label="Code"
                    className="flex w-72 shrink-0 flex-col justify-between p-4"
                  >
                    <h2 className="text-sm font-semibold">Code</h2>
                    <div className="text-center text-xl">{codeText}</div>
                    {getCode}
                    <div className="flex justify-between">
                      {actions.map(({ label, icon: Icon, disabled = false, run }) => (
                        <Tooltip key={label} content={label}>
                          <IconButton
                            variant="secondary"
                            aria-label={label}
                            disabled={disabled}
                            onClick={run}
                          >
                            <Icon />
                          </IconButton>
                        </Tooltip>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}
            {(fieldTest || !isWide) && (
              <div
                className={clsx(
                  "flex flex-wrap items-center gap-2 p-2 lg:flex-nowrap lg:px-3",
                  showTray && "border-t-theme border-border",
                )}
              >
                {fieldTest && (
                  <div className="relative flex min-w-0 items-center gap-2 overflow-x-auto p-1 max-lg:w-full lg:grow">
                    <ThemePicker loadout={loadout} compact onPick={pickTheme} />
                    {lamp}
                    {gear.map(({ id, label }) => {
                      const open = trayOpen && id === slot;
                      return (
                        <button
                          key={id}
                          type="button"
                          aria-expanded={open}
                          onClick={() => {
                            setSlot(id);
                            setTrayOpen(!open);
                          }}
                          className={frame(open, "h-10 shrink-0 gap-1.5 px-1.5 text-sm focus-ring")}
                        >
                          <span className="flex size-6 items-center justify-center overflow-hidden text-[1.875rem]">
                            <GearItem slot={id} loadout={loadout} />
                          </span>
                          {label}
                          <span className="sr-only"> {equippedIn(id, loadout)}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
                <div className="mr-auto">{codeText}</div>
                {moreActions}
                {getCode}
              </div>
            )}
          </footer>

          <output className="sr-only">{announcement}</output>
          <TakeHome loadout={loadout} code={code} open={dialogOpen} onOpenChange={setDialogOpen} />
        </div>
        <Toaster className="max-lg:top-24 max-lg:bottom-auto lg:bottom-56" />
      </IconProvider>
    </IconPackageContext>
  );
}
