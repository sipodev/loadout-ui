import type { Stage } from "../stage";
import { accordion } from "./accordion";
import { badge } from "./badge";
import { button } from "./button";
import { calendar } from "./calendar";
import { card } from "./card";
import { checkbox } from "./checkbox";
import { combobox } from "./combobox";
import { datePicker } from "./date-picker";
import { dialog } from "./dialog";
import { field } from "./field";
import { heading } from "./heading";
import { input } from "./input";
import { item } from "./item";
import { menu } from "./menu";
import { pagination } from "./pagination";
import { popover } from "./popover";
import { progress } from "./progress";
import { radioGroup } from "./radio-group";
import { scrollArea } from "./scroll-area";
import { select } from "./select";
import { switchStage } from "./switch";
import { table } from "./table";
import { tabs } from "./tabs";
import { textarea } from "./textarea";
import { toast } from "./toast";
import { tooltip } from "./tooltip";

/** The stage of every component, by the last part of its page's path. */
export const stages: Partial<Record<string, Stage>> = {
  accordion,
  badge,
  button,
  calendar,
  card,
  checkbox,
  combobox,
  "date-picker": datePicker,
  dialog,
  field,
  heading,
  input,
  item,
  menu,
  pagination,
  popover,
  progress,
  "radio-group": radioGroup,
  "scroll-area": scrollArea,
  select,
  switch: switchStage,
  table,
  tabs,
  textarea,
  toast,
  tooltip,
};
