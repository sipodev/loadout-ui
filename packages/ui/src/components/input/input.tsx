import type { ComponentProps, ReactElement } from "react";
import { Input as BaseInput } from "@base-ui/react/input";

import { cn } from "../../lib/cn";
import { controlBox } from "../../lib/control-box";

export interface InputProps extends Omit<ComponentProps<typeof BaseInput>, "className"> {
  className?: string;
}

/** A single-line text box. Put it in a Field to give it a label. */
export function Input({ className, ...props }: InputProps): ReactElement {
  return (
    <BaseInput
      {...props}
      className={cn(controlBox, "h-10 placeholder:text-muted-foreground", className)}
    />
  );
}
