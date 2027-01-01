import { type ReactElement, useMemo, useRef, useState } from "react";
import { clsx } from "clsx";
import { ButtonLink } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { IconProvider } from "@/components/ui/icon";
import { showToast } from "@/components/ui/toast";
import type { Loadout } from "loadoutui/loadout";
import { type ThemeId, themes } from "loadoutui/themes";
import { Link } from "react-router";

import { Commands } from "../components/commands";
import { BasicSampler } from "../customizer/blocks/basic";
import { RetroSampler } from "../customizer/blocks/retro";
import { TerminalSampler } from "../customizer/blocks/terminal";
import "../customizer/customizer.css";
import { isSame, standardLoadout, themeOf, withTheme } from "../customizer/gear";
import { frame, MiniRig } from "../customizer/gear-item";
import { IconPackageContext, iconSets } from "../customizer/icons";
import { Leaders, type LeaderSpec } from "../customizer/leaders";
import { Rig } from "../customizer/rig";
import { scopeOf, titleStyle } from "../customizer/scope";
import { usePopupScope } from "../customizer/use-popup-scope";
import { useWide } from "../customizer/use-wide";
import { Armory } from "./armory";
import { useLoadouts } from "./loadouts";
import { Logo } from "./logo";

const samplers: Record<ThemeId, () => ReactElement> = {
  basic: BasicSampler,
  retro: RetroSampler,
  terminal: TerminalSampler,
};

const leaders: readonly LeaderSpec<ThemeId>[] = themes.map(({ id }) => ({
  id,
  side: "left",
  part: "rig",
  end: ({ x, y, height }) => ({ x: x - 8, y: y + height / 2 }),
}));

const container = "mx-auto w-full max-w-[76rem] px-4 sm:px-6";
const footerLink = "rounded-theme-sm underline underline-offset-4 focus-ring";

export function Home() {
  const { state, dispatch, loadout } = useLoadouts();
  const [tried, setTried] = useState<ThemeId>();
  const [equipped, setEquipped] = useState<{ slot: ThemeId; count: number }>();
  const stage = useRef<HTMLDivElement>(null);
  const isWide = useWide();

  const shown = useMemo<Loadout>(
    () => (tried === undefined || tried === loadout.theme ? loadout : withTheme(loadout, tried)),
    [loadout, tried],
  );
  // The page already has the text size, so here it would count twice.
  const canvas = useMemo(() => scopeOf({ ...shown, textSize: 100 }), [shown]);
  usePopupScope(canvas);

  function equip(theme: ThemeId) {
    if (theme === loadout.theme) return;
    const next = withTheme(loadout, theme);
    const before = state.saved[state.active];
    dispatch({ type: "change", loadout: next });
    setEquipped({ slot: theme, count: (equipped?.count ?? 0) + 1 });
    showToast({
      id: "theme",
      title: `${before?.name} now wears ${themeOf(theme).label}`,
      ...(!isSame(loadout, standardLoadout(loadout.theme, loadout.mode)) && {
        description: "It has that theme's own fonts, icons and corners.",
      }),
      action: { label: "Undo", onClick: () => dispatch({ type: "change", loadout }) },
    });
  }

  const Sampler = samplers[shown.theme];

  return (
    <main id="content">
      <section aria-labelledby="intro" className="border-b-theme border-border">
        <div
          className={clsx(
            container,
            "grid items-center gap-8 py-8 lg:py-14 xl:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] xl:gap-14",
          )}
        >
          <div className="flex max-w-xl flex-col gap-4">
            <Logo className="size-16" />
            <Heading level={1} id="intro" tabIndex={-1} className="outline-hidden">
              Loadout UI
            </Heading>
            <p className="text-lg">
              Accessible React components that change their whole look with one attribute.
            </p>
            <p className="text-muted-foreground">
              Equip only the components you need. Each one becomes a file in your project, so you
              can change anything about it. It comes in three themes and is built on Base UI and
              Tailwind CSS.
            </p>
            <div className="mt-1 flex flex-wrap gap-3">
              <ButtonLink render={<Link to="/docs" />}>Get started</ButtonLink>
              <ButtonLink variant="secondary" render={<Link to="/customizer" />}>
                Open the customizer
              </ButtonLink>
            </div>
            <Commands label="starter command" start="create" rest="my-app" />
            <p className="text-sm text-muted-foreground">
              Loadout UI is an open demo until 1.0.0. Names, props and styles can still change.
            </p>
          </div>

          <div
            ref={stage}
            className="relative grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center"
          >
            <fieldset
              aria-label="Theme"
              className="grid min-w-0 grid-cols-3 gap-2 lg:flex lg:flex-col lg:gap-3"
            >
              {themes.map(({ id, label }) => {
                const standard = standardLoadout(id, loadout.mode);
                const on = id === loadout.theme;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => equip(id)}
                    onFocus={() => setTried(id)}
                    onBlur={() => setTried(undefined)}
                    onPointerEnter={() => setTried(id)}
                    onPointerLeave={() => setTried(undefined)}
                    className="flex min-w-0 cursor-pointer flex-col items-center gap-1 rounded-theme focus-ring lg:w-28"
                  >
                    <span
                      data-slot={id}
                      className={frame(
                        on,
                        clsx(
                          "h-14 w-full lg:size-28",
                          !on && tried === id && "border-dashed border-foreground",
                        ),
                      )}
                    >
                      <span
                        key={equipped?.slot === id ? equipped.count : 0}
                        className={clsx(
                          "inline-flex lg:scale-150",
                          equipped?.slot === id && "gear-snap",
                        )}
                      >
                        <MiniRig loadout={standard} />
                      </span>
                    </span>
                    <span className="max-w-full truncate" style={titleStyle(standard, "0.875rem")}>
                      {label}
                    </span>
                    <span className="h-4 text-xs font-medium">
                      {on ? "Equipped" : tried === id && "Trying"}
                    </span>
                  </button>
                );
              })}
            </fieldset>
            <InShown loadout={shown}>
              <div className="flex min-w-0 flex-col items-center gap-5 lg:items-end">
                <div
                  data-canvas
                  {...canvas.attributes}
                  style={canvas.style}
                  className="flex max-w-full font-body text-base text-foreground"
                >
                  <Rig theme="basic" />
                </div>
                <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  The one attribute
                  <code className="rounded-theme-sm border border-dashed border-input px-2 py-1 font-mono text-foreground">
                    data-theme="{shown.theme}"
                  </code>
                </p>
              </div>
            </InShown>
            <Leaders
              stage={stage}
              leaders={leaders.filter(({ id }) => id === shown.theme)}
              body="rig"
              marks={["rig"]}
              active={shown.theme}
              withLines={isWide}
              equipped={equipped}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="blocks" className="border-b-theme border-border">
        <div className={clsx(container, "flex flex-col gap-6 py-10 lg:py-14")}>
          <div className="flex max-w-prose flex-col gap-2">
            <Heading level={2} id="blocks">
              Example blocks
            </Heading>
            <p>
              Parts of an app, built from the components. They work, so press the buttons and fill
              in the forms. The other themes have their own.
            </p>
          </div>
          <InShown loadout={shown}>
            <div
              data-canvas
              {...canvas.attributes}
              style={canvas.style}
              className="@container font-body text-base text-foreground"
            >
              <Sampler />
            </div>
          </InShown>
        </div>
      </section>

      <section aria-labelledby="components" className="border-b-theme border-border">
        <div className={clsx(container, "flex flex-col gap-6 py-10 lg:py-14")}>
          <div className="flex max-w-prose flex-col gap-2">
            <Heading level={2} id="components">
              Components
            </Heading>
            <p>
              Every component, in the loadout you have equipped. Open one to try its options and
              equip it.
            </p>
          </div>
          <Armory />
        </div>
      </section>

      <footer className={clsx(container, "flex flex-wrap gap-x-6 gap-y-2 py-8 text-sm")}>
        <Link to="/docs" className={footerLink}>
          Docs
        </Link>
        <Link to="/customizer" className={footerLink}>
          Customizer
        </Link>
        <a href="https://github.com/sipodev/loadout-ui" className={footerLink}>
          GitHub
        </a>
        <a href="https://www.npmjs.com/package/loadoutui" className={footerLink}>
          npm
        </a>
      </footer>
    </main>
  );
}

/** Gives the parts that try a theme on that theme's icons. */
function InShown({ loadout, children }: { loadout: Loadout; children: ReactElement }) {
  return (
    <IconPackageContext value={loadout.icons}>
      <IconProvider icons={iconSets[loadout.icons]}>{children}</IconProvider>
    </IconPackageContext>
  );
}
