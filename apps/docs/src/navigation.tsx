import type { ReactElement } from "react";

import { FormValidationPage } from "./pages/form-validation";
import { BadgePage } from "./pages/badge";
import { ButtonPage } from "./pages/button";
import { DialogPage } from "./pages/dialog";
import { FieldPage } from "./pages/field";
import { FormPage } from "./pages/form";
import { HeadingPage } from "./pages/heading";
import { IconsPage } from "./pages/icons";
import { InputPage } from "./pages/input";
import { TabsPage } from "./pages/tabs";
import { TextareaPage } from "./pages/textarea";
import { CardPage } from "./pages/card";
import { CheckboxPage } from "./pages/checkbox";
import { SelectPage } from "./pages/select";
import { MenuPage } from "./pages/menu";
import { ProgressPage } from "./pages/progress";
import { RadioGroupPage } from "./pages/radio-group";
import { SwitchPage } from "./pages/switch";
import { ToastPage } from "./pages/toast";
import { TooltipPage } from "./pages/tooltip";
import { AccordionPage } from "./pages/accordion";
import { CalendarPage } from "./pages/calendar";
import { ComboboxPage } from "./pages/combobox";
import { DatePickerPage } from "./pages/date-picker";
import { ItemPage } from "./pages/item";
import { PaginationPage } from "./pages/pagination";
import { PopoverPage } from "./pages/popover";
import { ScrollAreaPage } from "./pages/scroll-area";
import { TablePage } from "./pages/table";
import { GettingStartedPage } from "./pages/getting-started";
import { ThemingPage } from "./pages/theming";

/** A page of the site, and what the search knows about it. */
export interface DocsPage {
  path: string;
  title: string;
  /** A shorter name for lists where the section is above it. Without it, they use the title. */
  shortTitle?: string;
  /** The page's own introduction. */
  description: string;
  /** Other words people may search for. */
  keywords: string;
  /** The page's headings, without the ones many pages share. */
  headings: readonly string[];
  element: ReactElement;
}

export const sections: readonly { title: string; pages: readonly DocsPage[] }[] = [
  {
    title: "Guides",
    pages: [
      {
        path: "/docs",
        title: "Getting started",
        description:
          "Start a new app, or equip the one you have. Components become files in your project, so you can change them.",
        keywords:
          "install setup npm styles fonts command cli create starter init add update diff apply code migrate ai skill claude cursor codex agent",
        headings: [
          "Start a new app",
          "Equip an app you have",
          "Use a component",
          "Change and update components",
          "Start from a loadout",
          "Move from 0.8",
          "Work with AI tools",
        ],
        element: <GettingStartedPage />,
      },
      {
        path: "/docs/theming",
        title: "Theming",
        description: "Attributes on the html element choose the look. Components stay the same.",
        keywords: "dark mode light colours colors palette css tokens variables",
        headings: [
          "Choose a theme and palette",
          "All looks",
          "Let people pick a look",
          "Use the theme in your own code",
          "Make your own theme",
        ],
        element: <ThemingPage />,
      },
      {
        path: "/docs/icons",
        title: "Icons",
        description: "Components have room for icons, and you choose the package they come from.",
        keywords: "lucide svg package iconprovider",
        headings: ["Pick a package", "Beside text", "Inside an input", "Icons the components draw"],
        element: <IconsPage />,
      },
    ],
  },
  {
    title: "Basic",
    pages: [
      {
        path: "/components/accordion",
        title: "Accordion",
        description: "Sections that open and close under their titles.",
        keywords: "collapse expand faq disclosure details",
        headings: ["One at a time", "Several open"],
        element: <AccordionPage />,
      },
      {
        path: "/components/badge",
        title: "Badge",
        description: "A short label for a status, a count or a category.",
        keywords: "tag chip pill status label",
        headings: ["Variants", "With icons"],
        element: <BadgePage />,
      },
      {
        path: "/components/button",
        title: "Button",
        description: "Starts an action, such as saving a form or opening a dialog.",
        keywords: "iconbutton action click link",
        headings: [
          "Variants",
          "Sizes",
          "Loading",
          "Disabled",
          "As a link",
          "With icons",
          "Icon only",
        ],
        element: <ButtonPage />,
      },
      {
        path: "/components/calendar",
        title: "Calendar",
        description: "A month of days to pick one from.",
        keywords: "date day month picker",
        headings: ["Limits", "Another language"],
        element: <CalendarPage />,
      },
      {
        path: "/components/card",
        title: "Card",
        description: "Groups related content and the actions for it.",
        keywords: "panel box container",
        headings: ["With a form"],
        element: <CardPage />,
      },
      {
        path: "/components/checkbox",
        title: "Checkbox",
        description: "Turns one option on or off, or picks several from a list.",
        keywords: "tick multiple",
        headings: ["Mixed", "Error"],
        element: <CheckboxPage />,
      },
      {
        path: "/components/combobox",
        title: "Combobox",
        description: "Picks one option from a long list, which gets shorter while people type.",
        keywords: "autocomplete typeahead search select filter dropdown",
        headings: ["With icons", "Loaded while typing"],
        element: <ComboboxPage />,
      },
      {
        path: "/components/date-picker",
        title: "Date picker",
        description: "A date people can type, or pick from a calendar.",
        keywords: "calendar day birthday input form",
        headings: ["In a form", "Far away dates"],
        element: <DatePickerPage />,
      },
      {
        path: "/components/dialog",
        title: "Dialog",
        description: "Asks a question or shows a short form on top of the page.",
        keywords: "modal popup window overlay",
        headings: ["Confirm", "With a form"],
        element: <DialogPage />,
      },
      {
        path: "/components/field",
        title: "Field",
        description:
          "Gives a control its label, help and error, and connects them for screen readers.",
        keywords: "label error help description",
        headings: ["Label and description", "Error", "Label on its own"],
        element: <FieldPage />,
      },
      {
        path: "/components/heading",
        title: "Heading",
        description: "A heading in the theme's own font.",
        keywords: "title font",
        headings: ["Sizes"],
        element: <HeadingPage />,
      },
      {
        path: "/components/input",
        title: "Input",
        description: "A text box for one line, such as a name or an email address.",
        keywords: "password text box",
        headings: ["Disabled", "With icons", "With a button"],
        element: <InputPage />,
      },
      {
        path: "/components/item",
        title: "Item",
        description: "One thing in a few words, with room for a picture and an action.",
        keywords: "list row media title description action",
        headings: ["In a list", "As links", "With a setting"],
        element: <ItemPage />,
      },
      {
        path: "/components/menu",
        title: "Menu",
        description: "A list of actions that opens from a button.",
        keywords: "dropdown actions context",
        headings: ["Actions", "Options to tick", "With icons"],
        element: <MenuPage />,
      },
      {
        path: "/components/pagination",
        title: "Pagination",
        description: "Moves between the pages of a long list.",
        keywords: "pages next previous table",
        headings: ["As links"],
        element: <PaginationPage />,
      },
      {
        path: "/components/popover",
        title: "Popover",
        description: "A small box with anything in it, which opens from a button.",
        keywords: "popup dropdown overlay flyout",
        headings: ["With options"],
        element: <PopoverPage />,
      },
      {
        path: "/components/progress",
        title: "Progress",
        description: "Shows how far along something is.",
        keywords: "bar loading percent health meter",
        headings: ["In segments", "When you don't know how long"],
        element: <ProgressPage />,
      },
      {
        path: "/components/radio-group",
        title: "Radio group",
        description:
          "Picks one option from a few that are all visible. For more than about five, use a Select.",
        keywords: "options choice",
        headings: ["In a row"],
        element: <RadioGroupPage />,
      },
      {
        path: "/components/scroll-area",
        title: "Scroll area",
        description: "Scrolls what doesn't fit, with a scrollbar in the theme's style.",
        keywords: "scrollbar overflow custom scroll",
        headings: ["Sideways"],
        element: <ScrollAreaPage />,
      },
      {
        path: "/components/select",
        title: "Select",
        description: "Picks one option from a list.",
        keywords: "dropdown picker options",
        headings: ["Controlled", "With icons"],
        element: <SelectPage />,
      },
      {
        path: "/components/switch",
        title: "Switch",
        description: "Turns a setting on or off right away.",
        keywords: "toggle on off",
        headings: ["With a description"],
        element: <SwitchPage />,
      },
      {
        path: "/components/table",
        title: "Table",
        description: "Rows and columns, for data people compare.",
        keywords: "data grid rows columns sort",
        headings: ["Sorting", "Picking rows"],
        element: <TablePage />,
      },
      {
        path: "/components/tabs",
        title: "Tabs",
        description: "Switches between views of the same thing without leaving the page.",
        keywords: "views panels",
        headings: ["With icons"],
        element: <TabsPage />,
      },
      {
        path: "/components/textarea",
        title: "Textarea",
        description: "A text box for several lines, such as a note or a description.",
        keywords: "text box multiline note",
        headings: [],
        element: <TextareaPage />,
      },
      {
        path: "/components/toast",
        title: "Toast",
        description: "A short message in the corner that says what just happened.",
        keywords: "notification message snackbar alert",
        headings: ["Set up", "Success and error", "With an action", "Progress"],
        element: <ToastPage />,
      },
      {
        path: "/components/tooltip",
        title: "Tooltip",
        description: "A short hint for a control, on hover and keyboard focus.",
        keywords: "hint hover popup",
        headings: ["On an icon button"],
        element: <TooltipPage />,
      },
    ],
  },
  {
    title: "Forms",
    pages: [
      {
        path: "/components/form",
        title: "Form",
        shortTitle: "Basic",
        description:
          "Collects the values of its fields, checks them, and moves focus to the first problem.",
        keywords: "submit required",
        headings: ["Contact form", "Errors from the server", "More complex forms"],
        element: <FormPage />,
      },
      {
        path: "/components/form-validation",
        title: "Form validation",
        shortTitle: "Validation",
        description:
          "For forms with their own rules and messages. React Hook Form handles the values, and Zod describes what is valid.",
        keywords: "react hook form zod schema rules errors",
        headings: [
          "Describe what is valid",
          "Sign-up",
          "Rows people can add",
          "Several steps",
          "HookForm",
          "HookFormField props",
        ],
        element: <FormValidationPage />,
      },
    ],
  },
];

export const pages = sections.flatMap((section) => section.pages);

/** The pages about a component, in the order of the menu. */
export const componentPages = pages.filter(({ path }) => path.startsWith("/components/"));
