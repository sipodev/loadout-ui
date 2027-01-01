import type { ComponentProps, ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../../../lib/utils";
import { titleStyles } from "../../../lib/styles";

export type CardProps = ComponentProps<"div">;

/** Groups related content in a box. */
export function Card({ className, ...props }: CardProps): ReactElement {
  return (
    <div
      {...props}
      className={cn(
        "border-theme border-solid rounded-theme border-border bg-surface font-body text-surface-foreground shadow-theme",
        className,
      )}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<"div">): ReactElement {
  return <div {...props} className={cn("flex flex-col gap-1.5 p-5", className)} />;
}

export interface CardTitleProps extends Omit<ComponentProps<"h3">, "className"> {
  /** Changes the heading level to fit the page, such as `<h2 />`. Defaults to an h3. */
  render?: ReactElement;
  className?: string;
}

export function CardTitle({ className, render, ...props }: CardTitleProps): ReactElement {
  return useRender({
    defaultTagName: "h3",
    render,
    props: { ...props, className: cn(titleStyles, className) },
  });
}

export function CardDescription({ className, ...props }: ComponentProps<"p">): ReactElement {
  return <p {...props} className={cn("text-sm text-muted-foreground", className)} />;
}

export function CardContent({ className, ...props }: ComponentProps<"div">): ReactElement {
  return <div {...props} className={cn("px-5 pb-5 first:pt-5", className)} />;
}

export function CardFooter({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      {...props}
      className={cn(
        "flex flex-wrap items-center justify-end gap-3 border-t-theme border-solid border-border px-5 py-4",
        className,
      )}
    />
  );
}
