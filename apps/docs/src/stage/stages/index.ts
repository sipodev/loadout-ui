import type { Stage } from "../stage";
import { badge } from "./badge";
import { button } from "./button";
import { card } from "./card";
import { checkbox } from "./checkbox";
import { dialog } from "./dialog";
import { field } from "./field";
import { heading } from "./heading";
import { input } from "./input";
import { menu } from "./menu";
import { progress } from "./progress";
import { radioGroup } from "./radio-group";
import { select } from "./select";
import { switchStage } from "./switch";
import { tabs } from "./tabs";
import { textarea } from "./textarea";
import { toast } from "./toast";
import { tooltip } from "./tooltip";

/** The stage of every component, by the last part of its page's path. */
export const stages: Partial<Record<string, Stage>> = {
  badge,
  button,
  card,
  checkbox,
  dialog,
  field,
  heading,
  input,
  menu,
  progress,
  "radio-group": radioGroup,
  select,
  switch: switchStage,
  tabs,
  textarea,
  toast,
  tooltip,
};
