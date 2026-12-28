import type { ReactElement, ReactNode } from "react";
import { Toast as BaseToast } from "@base-ui/react/toast";

import { cn } from "../../lib/cn";
import { AlertIcon, CheckIcon, CloseIcon } from "../../lib/icons";
import { fade } from "../../lib/popup";
import { Button } from "../button/button";

const manager = BaseToast.createToastManager();
let count = 0;

export interface ToastAction {
  label: string;
  /** Runs when it's pressed. The message then closes. */
  onClick: () => void;
}

export interface ToastOptions {
  /** What happened, such as "Project saved". */
  title: ReactNode;
  /** More detail, or how to fix what went wrong. */
  description?: ReactNode;
  /** Adds an icon. Screen readers read an "error" out at once. */
  type?: "success" | "error";
  /** A button in the message, such as Undo. */
  action?: ToastAction;
  /**
   * How long it stays, in milliseconds. 0 keeps it until it's closed. Defaults to 5000, to 10000
   * with an action, and to 0 for an error.
   */
  timeout?: number;
  /** Showing another message with the same id replaces the first one. */
  id?: string;
}

/** Shows a short message in the corner. Works anywhere, once the app has a Toaster. */
export function showToast({
  title,
  description,
  type,
  action,
  timeout = type === "error" ? 0 : action ? 10_000 : 5000,
  id = `loadoutui-toast-${++count}`,
}: ToastOptions): string {
  return manager.add({
    id,
    title,
    description,
    type,
    timeout,
    priority: type === "error" ? "high" : "low",
    actionProps: action && {
      children: action.label,
      onClick: () => {
        manager.close(id);
        action.onClick();
      },
    },
  });
}

/** Closes the message with this id, or every message. */
export function closeToast(id?: string): void {
  manager.close(id);
}

export interface ToasterProps {
  /** How many messages show at once. Older ones wait until there is room. Defaults to 3. */
  limit?: number;
  /** What screen readers call the area with the messages. Defaults to "Notifications". */
  label?: string;
  /** What screen readers call the close button. Defaults to "Close". */
  closeLabel?: string;
  /** Applies to the area with the messages, such as `right-auto left-4`. */
  className?: string;
}

/** The place where messages appear. Put one in your app, near the root. */
export function Toaster({
  limit = 3,
  label = "Notifications",
  closeLabel = "Close",
  className,
}: ToasterProps): ReactElement {
  return (
    <BaseToast.Provider toastManager={manager} limit={limit}>
      <BaseToast.Portal>
        <BaseToast.Viewport
          aria-label={label}
          className={cn(
            "fixed right-4 bottom-4 z-60 flex w-[calc(100vw-2rem)] max-w-sm flex-col-reverse gap-3 outline-hidden",
            className,
          )}
        >
          <Messages closeLabel={closeLabel} />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

function Messages({ closeLabel }: { closeLabel: string }) {
  const { toasts } = BaseToast.useToastManager();
  return toasts.map((toast) => (
    <BaseToast.Root
      key={toast.id}
      toast={toast}
      swipeDirection="right"
      className={cn(
        "border-theme border-solid rounded-theme border-border bg-surface p-4 font-body text-surface-foreground shadow-theme focus-ring",
        "data-limited:hidden data-[type=error]:border-destructive-text",
        fade,
      )}
    >
      <BaseToast.Content className="flex items-start gap-3">
        {toast.type === "success" && <CheckIcon className="mt-1 size-4 shrink-0" />}
        {toast.type === "error" && (
          <AlertIcon className="mt-1 size-4 shrink-0 text-destructive-text" />
        )}
        <div className="min-w-0 grow">
          <BaseToast.Title render={<p />} className="font-medium" />
          <BaseToast.Description className="text-sm text-muted-foreground" />
          <BaseToast.Action render={<Button variant="secondary" size="sm" />} className="mt-3" />
        </div>
        <BaseToast.Close
          aria-label={closeLabel}
          className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-theme-sm text-muted-foreground focus-ring hover:bg-muted hover:text-surface-foreground"
        >
          <CloseIcon className="size-4" />
        </BaseToast.Close>
      </BaseToast.Content>
    </BaseToast.Root>
  ));
}
