import type { ComponentProps, ReactElement } from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";

import { cn } from "../../lib/cn";
import { CloseIcon } from "../../lib/icons";
import { titleStyles } from "../../lib/title-styles";

const fade =
  "transition-opacity duration-(--ui-motion-duration) data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none";

export type DialogProps = ComponentProps<typeof BaseDialog.Root>;

/** Holds the trigger and the content. Renders nothing itself. */
export function Dialog(props: DialogProps): ReactElement {
  return <BaseDialog.Root {...props} />;
}

/** Opens the dialog. Give it a look with `render={<Button />}`. */
export function DialogTrigger(props: ComponentProps<typeof BaseDialog.Trigger>): ReactElement {
  return <BaseDialog.Trigger {...props} />;
}

/** Closes the dialog. Give it a look with `render={<Button />}`. */
export function DialogClose(props: ComponentProps<typeof BaseDialog.Close>): ReactElement {
  return <BaseDialog.Close {...props} />;
}

export interface DialogContentProps extends Omit<
  ComponentProps<typeof BaseDialog.Popup>,
  "className"
> {
  className?: string;
  /** What screen readers call the close button in the corner. Defaults to "Close". */
  closeLabel?: string;
}

/** The window itself, centred over a dimmed page. */
export function DialogContent({
  className,
  closeLabel = "Close",
  children,
  ...props
}: DialogContentProps): ReactElement {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className={cn("fixed inset-0 z-50 bg-overlay", fade)} />
      <BaseDialog.Popup
        {...props}
        className={cn(
          "fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto",
          "border-theme border-solid rounded-theme border-border bg-surface p-6 font-body text-surface-foreground shadow-theme outline-hidden",
          fade,
          className,
        )}
      >
        {children}
        {/* Last, so the first thing focused is in the content rather than the way out. */}
        <BaseDialog.Close
          aria-label={closeLabel}
          className="absolute top-3 right-3 inline-flex size-8 cursor-pointer items-center justify-center rounded-theme-sm text-muted-foreground focus-ring hover:bg-muted hover:text-surface-foreground"
        >
          <CloseIcon className="size-4" />
        </BaseDialog.Close>
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
}

export interface DialogTitleProps extends Omit<
  ComponentProps<typeof BaseDialog.Title>,
  "className"
> {
  className?: string;
}

/** Names the dialog for screen readers, so every dialog needs one. */
export function DialogTitle({ className, ...props }: DialogTitleProps): ReactElement {
  return <BaseDialog.Title {...props} className={cn(titleStyles, "pr-8", className)} />;
}

export interface DialogDescriptionProps extends Omit<
  ComponentProps<typeof BaseDialog.Description>,
  "className"
> {
  className?: string;
}

export function DialogDescription({ className, ...props }: DialogDescriptionProps): ReactElement {
  return (
    <BaseDialog.Description
      {...props}
      className={cn("mt-2 text-sm text-muted-foreground", className)}
    />
  );
}

export function DialogFooter({ className, ...props }: ComponentProps<"div">): ReactElement {
  return <div {...props} className={cn("mt-6 flex flex-wrap justify-end gap-3", className)} />;
}
