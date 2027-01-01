import type { ComponentProps, ReactElement, ReactNode } from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../../lib/utils";
import { iconSize } from "../../../lib/styles";

const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap select-none",
    "font-control font-(weight:--ui-control-weight) tracking-(--ui-control-tracking) leading-none",
    "border-theme border-solid rounded-theme focus-ring",
    "transition-[background-color,box-shadow,translate] duration-(--ui-motion-duration) motion-reduce:transition-none",
    "not-data-disabled:active:translate-y-(--ui-press-offset) not-data-disabled:active:shadow-pressed",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
    iconSize,
  ],
  {
    variants: {
      variant: {
        primary:
          "border-control-border bg-primary text-primary-foreground shadow-control not-data-disabled:hover:bg-primary-hover",
        secondary:
          "border-control-border bg-secondary text-secondary-foreground shadow-control not-data-disabled:hover:bg-secondary-hover",
        ghost: "border-transparent bg-transparent text-inherit not-data-disabled:hover:bg-muted",
        destructive:
          "border-control-border bg-destructive text-destructive-foreground shadow-control not-data-disabled:hover:bg-destructive-hover",
      },
      size: {
        sm: "h-8 px-3 text-control-sm",
        md: "h-10 px-4 text-control-sm",
        lg: "h-12 px-6 text-control-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonVariants = VariantProps<typeof buttonVariants>;

interface ButtonStyleProps {
  /** How prominent the button is. Use one primary button per view. Defaults to "primary". */
  variant?: NonNullable<ButtonVariants["variant"]>;
  /** Defaults to "md". */
  size?: NonNullable<ButtonVariants["size"]>;
  className?: string;
}

export interface ButtonProps
  extends Omit<ComponentProps<typeof BaseButton>, "className">, ButtonStyleProps {
  /** Shows a spinner and blocks clicks. The button keeps keyboard focus while it loads. */
  loading?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  focusableWhenDisabled = loading && !disabled,
  className,
  children,
  ...props
}: ButtonProps): ReactElement {
  return (
    <BaseButton
      {...props}
      disabled={disabled || loading}
      focusableWhenDisabled={focusableWhenDisabled}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {loading && (
        <span
          aria-hidden="true"
          data-slot="spinner"
          className="spinner-shape size-4 shrink-0 animate-spin [animation-timing-function:var(--ui-spinner-timing)] motion-reduce:animate-none"
        />
      )}
      {children}
    </BaseButton>
  );
}

export interface IconButtonProps extends ButtonProps {
  /** Names the button, because an icon has no text. */
  "aria-label": string;
  /** The icon. A spinner takes its place while the button loads. */
  children: ReactNode;
}

const squares = { sm: "w-8 px-0", md: "w-10 px-0", lg: "w-12 px-0" };

/** A square button with only an icon. */
export function IconButton({
  size = "md",
  className,
  children,
  ...props
}: IconButtonProps): ReactElement {
  return (
    <Button {...props} size={size} className={cn(squares[size], className)}>
      {!props.loading && children}
    </Button>
  );
}

export interface ButtonLinkProps extends Omit<ComponentProps<"a">, "className">, ButtonStyleProps {
  /** Renders a router's link instead of a plain one, such as `<Link to="/settings" />`. */
  render?: ReactElement;
}

/** A link that looks like a button. Use it when pressing it goes to another page. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  render,
  ...props
}: ButtonLinkProps): ReactElement {
  return useRender({
    defaultTagName: "a",
    render,
    props: { ...props, className: cn(buttonVariants({ variant, size }), className) },
  });
}
