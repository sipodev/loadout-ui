import { type ComponentProps, createContext, type ReactElement, use } from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";

import { cn } from "../../../lib/utils";
import { iconSize } from "../../../lib/styles";
import { Icon } from "../icon";

const LevelContext = createContext<2 | 3 | 4 | 5 | 6>(3);

export interface AccordionProps extends Omit<
  ComponentProps<typeof BaseAccordion.Root<string>>,
  "className"
> {
  /** The heading level of the titles, to fit the page's outline. Defaults to 3. */
  level?: 2 | 3 | 4 | 5 | 6;
  className?: string;
}

/** Sections that open and close under their titles. */
export function Accordion({ level = 3, className, ...props }: AccordionProps): ReactElement {
  return (
    <LevelContext value={level}>
      <BaseAccordion.Root
        {...props}
        className={cn(
          "flex w-full flex-col border-t-theme border-solid border-border font-body",
          className,
        )}
      />
    </LevelContext>
  );
}

export interface AccordionItemProps extends Omit<
  ComponentProps<typeof BaseAccordion.Item>,
  "className"
> {
  className?: string;
}

/** Holds one AccordionTrigger and its AccordionPanel. */
export function AccordionItem({ className, ...props }: AccordionItemProps): ReactElement {
  return (
    <BaseAccordion.Item
      {...props}
      className={cn("border-b-theme border-solid border-border", className)}
    />
  );
}

export interface AccordionTriggerProps extends Omit<
  ComponentProps<typeof BaseAccordion.Trigger>,
  "className"
> {
  className?: string;
}

/** The title, which opens and closes the panel under it. */
export function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionTriggerProps): ReactElement {
  const Title = `h${use(LevelContext)}` as const;
  return (
    <BaseAccordion.Header render={<Title />} className="flex">
      <BaseAccordion.Trigger
        {...props}
        className={cn(
          "group flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-theme-sm px-2 py-3 text-left text-base font-medium focus-ring not-data-disabled:hover:bg-muted",
          "data-disabled:cursor-not-allowed data-disabled:opacity-50",
          iconSize,
          className,
        )}
      >
        {children}
        <Icon
          name="chevronDown"
          className="ml-auto size-4 transition-transform duration-(--ui-motion-duration) group-data-panel-open:rotate-180 motion-reduce:transition-none"
        />
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}

export interface AccordionPanelProps extends Omit<
  ComponentProps<typeof BaseAccordion.Panel>,
  "className"
> {
  /** Applies to the content, inside the part that opens. */
  className?: string;
}

/** What shows while the item is open. */
export function AccordionPanel({
  className,
  children,
  ...props
}: AccordionPanelProps): ReactElement {
  return (
    <BaseAccordion.Panel
      {...props}
      className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-(--ui-motion-duration) data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
    >
      <div className={cn("px-2 pt-1 pb-4 text-base", className)}>{children}</div>
    </BaseAccordion.Panel>
  );
}
