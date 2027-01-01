import { Calendar, Check, ChevronDown, Minus, TriangleAlert, X } from "lucide-react";

import type { IconSet } from "./icon-set";

/** The icons components draw themselves. Change any of them here. */
export const defaultIcons: IconSet = {
  check: Check,
  minus: Minus,
  close: X,
  alert: TriangleAlert,
  chevronDown: ChevronDown,
  calendar: Calendar,
};
