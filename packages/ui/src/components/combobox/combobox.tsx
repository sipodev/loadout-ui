import { type ComponentProps, type ReactElement, type ReactNode, type Ref, useMemo } from "react";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";

import { cn } from "../../lib/cn";
import { controlBox } from "../../lib/control-box";
import { iconSize } from "../../lib/icon-size";
import { listPopup, listPopupItem } from "../../lib/popup";
import { Icon } from "../icon/icon";

export interface ComboboxItem<Value extends string = string> {
  value: Value;
  /** The text people search in. */
  label: string;
  /** Shown before the label in the list. */
  icon?: ReactNode;
  disabled?: boolean;
}

export interface ComboboxProps<Value extends string = string> {
  items: readonly ComboboxItem<Value>[];
  value?: Value | null;
  defaultValue?: Value | null;
  /** Called when another option is picked, and with null when the box is emptied. */
  onValueChange?: (value: Value | null) => void;
  /** Called with every change of the text, to load the items that match it. */
  onSearch?: (text: string) => void;
  /** Shown while the box is empty. */
  placeholder?: string;
  /** Shown when no option matches. Defaults to "Nothing found". */
  emptyText?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  /** The name the value is submitted under in a form. */
  name?: string;
  id?: string;
  onBlur?: ComponentProps<"input">["onBlur"];
  /** Words in another language. */
  labels?: { clear?: string; open?: string };
  className?: string;
  ref?: Ref<HTMLInputElement>;
  /** Needed only outside a Field with a label. */
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

const button =
  "inline-flex size-8 cursor-pointer items-center justify-center rounded-theme-sm text-muted-foreground focus-ring hover:bg-muted hover:text-foreground data-disabled:cursor-not-allowed";

/** Picks one option from a long list, which gets shorter while people type. */
export function Combobox<Value extends string = string>({
  items,
  onValueChange,
  onSearch,
  placeholder,
  emptyText = "Nothing found",
  labels: { clear = "Clear", open = "Show options" } = {},
  onBlur,
  className,
  ref,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  ...props
}: ComboboxProps<Value>): ReactElement {
  const collection = useMemo(
    () =>
      BaseCombobox.createItems([...items], {
        getValue: ({ value }) => value,
        getLabel: ({ label }) => label,
      }),
    [items],
  );

  return (
    <BaseCombobox.Root
      {...props}
      items={collection}
      autoHighlight
      onValueChange={(value) => onValueChange?.(value)}
      onInputValueChange={(text, { reason }) => {
        // Picking an option also changes the text, but that is no search.
        if (reason === "input-change" || reason === "input-clear") onSearch?.(text);
      }}
    >
      <BaseCombobox.InputGroup
        className={cn(
          "relative w-full",
          // More room while the button that clears it shows.
          "has-[[data-slot=clear]]:[&_input]:pr-18",
          className,
        )}
      >
        <BaseCombobox.Input
          ref={ref}
          onBlur={onBlur}
          placeholder={placeholder}
          aria-label={ariaLabel}
          // Set only when given, so it doesn't undo the link to a Field's label.
          {...(ariaLabelledby && { "aria-labelledby": ariaLabelledby })}
          className={cn(controlBox, "h-10 pr-10 placeholder:text-muted-foreground")}
        />
        <div className="absolute inset-y-0 right-1 flex items-center">
          <BaseCombobox.Clear data-slot="clear" aria-label={clear} className={button}>
            <Icon name="close" className="size-4" />
          </BaseCombobox.Clear>
          <BaseCombobox.Trigger aria-label={open} className={button}>
            <Icon name="chevronDown" className="size-4" />
          </BaseCombobox.Trigger>
        </div>
      </BaseCombobox.InputGroup>
      <BaseCombobox.Portal>
        <BaseCombobox.Positioner sideOffset={4} className="z-50">
          <BaseCombobox.Popup className={cn(listPopup, "w-(--anchor-width)")}>
            <BaseCombobox.Empty className="px-2 py-2 text-muted-foreground empty:hidden">
              {emptyText}
            </BaseCombobox.Empty>
            <BaseCombobox.List className="outline-hidden">
              {({ value, label, icon, disabled }: ComboboxItem<Value>) => (
                <BaseCombobox.Item
                  key={value}
                  value={value}
                  disabled={disabled}
                  className={cn(listPopupItem)}
                >
                  <span className={cn("flex min-w-0 items-center gap-2", iconSize)}>
                    {icon}
                    <span className="truncate">{label}</span>
                  </span>
                  <span className="size-4 shrink-0">
                    <BaseCombobox.ItemIndicator>
                      <Icon name="check" className="size-4" />
                    </BaseCombobox.ItemIndicator>
                  </span>
                </BaseCombobox.Item>
              )}
            </BaseCombobox.List>
          </BaseCombobox.Popup>
        </BaseCombobox.Positioner>
      </BaseCombobox.Portal>
    </BaseCombobox.Root>
  );
}
