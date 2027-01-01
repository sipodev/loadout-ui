import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn";
import { Icon } from "../icon/icon";
import { ScrollArea } from "../scroll-area/scroll-area";

export interface TableProps extends ComponentProps<"table"> {
  /** How much room the rows take. Defaults to "md". */
  size?: "sm" | "md";
  /** Gives every other row a background, which helps in wide tables. */
  striped?: boolean;
}

/** Rows and columns. A table wider than the page scrolls sideways on its own. */
export function Table({
  size = "md",
  striped = false,
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  ...props
}: TableProps): ReactElement {
  return (
    <ScrollArea orientation="horizontal" className="w-full">
      <table
        {...props}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        data-size={size}
        data-striped={striped || undefined}
        className={cn(
          "group/table w-full border-collapse text-left font-body text-base",
          className,
        )}
      />
    </ScrollArea>
  );
}

/** Says what the table shows. Put it first in the table. */
export function TableCaption({ className, ...props }: ComponentProps<"caption">): ReactElement {
  return (
    <caption {...props} className={cn("pb-3 text-left text-sm text-muted-foreground", className)} />
  );
}

export function TableHeader({ className, ...props }: ComponentProps<"thead">): ReactElement {
  return (
    <thead {...props} className={cn("border-b-theme border-solid border-border", className)} />
  );
}

export function TableBody({ className, ...props }: ComponentProps<"tbody">): ReactElement {
  return (
    <tbody
      {...props}
      className={cn(
        "*:border-b *:border-solid *:border-border *:last:border-b-0",
        "group-data-striped/table:*:even:bg-muted",
        className,
      )}
    />
  );
}

/** Rows at the end, such as a total. */
export function TableFooter({ className, ...props }: ComponentProps<"tfoot">): ReactElement {
  return (
    <tfoot
      {...props}
      className={cn("border-t-theme border-solid border-border font-medium", className)}
    />
  );
}

export interface TableRowProps extends ComponentProps<"tr"> {
  /** Marks a picked row. Show it in the row too, such as with a Checkbox. */
  selected?: boolean;
}

export function TableRow({ selected = false, className, ...props }: TableRowProps): ReactElement {
  return (
    <tr
      {...props}
      data-selected={selected || undefined}
      className={cn("data-selected:bg-muted", className)}
    />
  );
}

const cell =
  "px-3 py-2.5 align-middle group-data-[size=sm]/table:py-1.5 group-data-[size=sm]/table:text-sm";
const numbers = "text-right tabular-nums";

export interface TableHeadProps extends ComponentProps<"th"> {
  /** Lines numbers up on the right. Set it on the cells under it too. */
  numeric?: boolean;
  /** How the rows are sorted by this column now. */
  sort?: "ascending" | "descending" | "none";
  /** Makes the title a button. Sort the rows yourself, and pass the new order as `sort`. */
  onSort?: () => void;
}

/** The title of a column, or of a row with `scope="row"`. */
export function TableHead({
  numeric = false,
  sort,
  onSort,
  className,
  children,
  ...props
}: TableHeadProps): ReactElement {
  return (
    <th
      scope="col"
      {...props}
      aria-sort={sort}
      className={cn(cell, "text-sm font-medium", numeric && numbers, className)}
    >
      {onSort ? (
        <button
          type="button"
          onClick={onSort}
          className={cn(
            "group -mx-1.5 -my-1 inline-flex cursor-pointer items-center gap-1.5 rounded-theme-sm px-1.5 py-1 text-left focus-ring hover:bg-muted",
            // The arrow goes first, so the title lines up with the numbers.
            numeric && "flex-row-reverse text-right",
          )}
        >
          {children}
          <Icon
            name="chevronDown"
            className={cn(
              "size-4 shrink-0",
              sort === "ascending" && "rotate-180",
              // Keeps its place, so the title doesn't move when the column is sorted.
              (sort === undefined || sort === "none") &&
                "opacity-0 group-hover:opacity-60 group-focus-visible:opacity-60",
            )}
          />
        </button>
      ) : (
        children
      )}
    </th>
  );
}

export interface TableCellProps extends ComponentProps<"td"> {
  /** Lines numbers up on the right. */
  numeric?: boolean;
}

export function TableCell({ numeric = false, className, ...props }: TableCellProps): ReactElement {
  return <td {...props} className={cn(cell, numeric && numbers, className)} />;
}
