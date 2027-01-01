import { useEffect, useRef, useState } from "react";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Search as SearchIcon } from "lucide-react";
import { Link, useLocation } from "react-router";

import { find, type Result, type ResultGroup, suggestions } from "./find";
import { recentPages } from "./recent-pages";

const isMac = /mac|iphone|ipad/i.test(navigator.userAgent);

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || target.matches("input, textarea, select"));

/** The search button in the header, and the dialog it opens. */
export function Search() {
  const [open, setOpen] = useState(false);
  const pickedRef = useRef(false);
  const { hash } = useLocation();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const shortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      if (!shortcut && (event.key !== "/" || isTyping(event.target))) return;
      event.preventDefault();
      pickedRef.current = false;
      setOpen(true);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        pickedRef.current = false;
        setOpen(nextOpen);
      }}
      onOpenChangeComplete={(nowOpen) => {
        // After picking a result, focus goes to the heading it opened instead of back to the button.
        if (nowOpen || !pickedRef.current) return;
        const target = document.getElementById(hash.slice(1) || "content");
        target?.querySelector<HTMLElement>("h1, h2")?.focus({ preventScroll: true });
      }}
    >
      <DialogTrigger
        aria-label="Search"
        aria-keyshortcuts="Control+K Meta+K"
        className="flex size-9 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-theme border-theme border-solid border-input bg-input-background text-sm text-muted-foreground focus-ring xl:w-52 xl:shrink xl:justify-start xl:px-3"
      >
        <SearchIcon className="size-4 shrink-0" />
        <span className="hidden xl:inline">Search</span>
        <kbd className="ml-auto hidden font-body text-xs xl:inline">{isMac ? "⌘ K" : "Ctrl K"}</kbd>
      </DialogTrigger>
      <DialogContent
        closeLabel="Close search"
        finalFocus={() => !pickedRef.current}
        className="top-0 left-0 flex h-dvh max-h-none w-full max-w-none translate-none flex-col overflow-hidden rounded-none border-0 p-0 sm:top-[12vh] sm:left-1/2 sm:h-auto sm:max-h-[70vh] sm:max-w-xl sm:-translate-x-1/2 sm:rounded-theme sm:border-theme"
      >
        <DialogTitle className="sr-only">Search</DialogTitle>
        <SearchBox
          onPick={() => {
            pickedRef.current = true;
            setOpen(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

function SearchBox({ onPick }: { onPick: () => void }) {
  const { pathname } = useLocation();
  const [query, setQuery] = useState("");
  const [initial] = useState(() => suggestions(recentPages(), pathname));

  const found = find(query);
  const nothingFound = query.trim() !== "" && found.length === 0;
  const groups: ResultGroup[] =
    found.length > 0
      ? [{ label: "Results", items: found }]
      : initial.filter(({ label }) => !nothingFound || label === "Recommended");

  return (
    <Autocomplete.Root
      inline
      open
      mode="none"
      autoHighlight="always"
      // Otherwise the first result is picked again whenever the pointer leaves the list.
      keepHighlight
      items={groups}
      itemToStringValue={(result: Result) => result.title}
      value={query}
      onValueChange={(value, { reason }) => {
        // Picking a result would otherwise write its name in the input.
        if (reason !== "item-press") setQuery(value);
      }}
    >
      <div className="flex shrink-0 items-center gap-3 border-b-theme border-border pr-14 pl-4">
        <SearchIcon className="size-5 shrink-0 text-muted-foreground" />
        <Autocomplete.Input
          aria-label="Search the documentation"
          placeholder="Search the documentation"
          className="h-14 w-full min-w-0 bg-transparent text-base outline-hidden placeholder:text-muted-foreground"
        />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto p-2">
        <Autocomplete.Status className="px-2 text-sm text-muted-foreground">
          {nothingFound && (
            <span className="block py-3">
              Nothing found for “{query.trim()}”. You could try one of these pages.
            </span>
          )}
          {found.length > 0 && (
            <span className="sr-only">
              {found.length === 1 ? "1 result" : `${found.length} results`}
            </span>
          )}
        </Autocomplete.Status>
        <Autocomplete.List className="outline-hidden">
          {(group: ResultGroup) => (
            <Autocomplete.Group key={group.label} items={group.items} className="mb-2 last:mb-0">
              <Autocomplete.GroupLabel className="px-2 py-2 text-sm text-muted-foreground">
                {group.label}
              </Autocomplete.GroupLabel>
              <Autocomplete.Collection>
                {(result: Result) => (
                  <Autocomplete.Item
                    key={result.to}
                    value={result}
                    render={<Link to={result.to} />}
                    // A click that opens a new tab leaves the search as it is.
                    onClick={(event) => {
                      if (!event.ctrlKey && !event.metaKey && !event.shiftKey) onPick();
                    }}
                    className="flex cursor-pointer scroll-my-2 items-center gap-4 rounded-theme-sm px-2 py-2 outline-hidden select-none data-highlighted:bg-muted"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{result.title}</span>
                      <span className="block truncate text-sm text-muted-foreground">
                        {result.description}
                      </span>
                    </span>
                    <span className="shrink-0 text-sm text-muted-foreground">{result.group}</span>
                  </Autocomplete.Item>
                )}
              </Autocomplete.Collection>
            </Autocomplete.Group>
          )}
        </Autocomplete.List>
      </div>
    </Autocomplete.Root>
  );
}
