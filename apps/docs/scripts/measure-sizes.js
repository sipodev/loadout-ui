// Measures what an app downloads when it uses only one component, and writes src/stage/sizes.json.
// Run `pnpm --filter docs measure`.
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { build } from "vite";

/** What someone imports to use each component, by the last part of its page's address. */
const parts = {
  accordion: "Accordion, AccordionItem, AccordionPanel, AccordionTrigger",
  badge: "Badge",
  button: "Button",
  calendar: "Calendar",
  card: "Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle",
  checkbox: "Checkbox",
  combobox: "Combobox",
  "date-picker": "DatePicker",
  dialog:
    "Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger",
  field: "Field",
  heading: "Heading",
  input: "Input",
  item: "Item, ItemList",
  menu: "Menu, MenuContent, MenuItem, MenuTrigger",
  pagination: "Pagination",
  popover: "Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger",
  progress: "Progress",
  "radio-group": "RadioGroup",
  "scroll-area": "ScrollArea",
  select: "Select",
  switch: "Switch",
  table: "Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow",
  tabs: "Tab, Tabs, TabsList, TabsPanel",
  textarea: "Textarea",
  toast: "showToast, Toaster",
  tooltip: "Tooltip",
};

/** Compressed kilobytes, with everything a component needs except React. */
async function measure(name, names) {
  const { output } = await build({
    configFile: false,
    logLevel: "silent",
    publicDir: false,
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("../../../packages/components/src", import.meta.url)),
      },
    },
    plugins: [
      {
        name: "entry",
        resolveId: (id) => (id === "entry" ? "\0entry" : null),
        load: (id) =>
          id === "\0entry" ? `export { ${names} } from "@/components/ui/${name}";` : null,
      },
    ],
    build: {
      write: false,
      rolldownOptions: {
        input: "entry",
        preserveEntrySignatures: "strict",
        external: /^react(-dom)?(\/|$)/,
      },
    },
  });
  const code = output.map((file) => ("code" in file ? file.code : "")).join("");
  return Math.round(gzipSync(code).length / 1024);
}

const sizes = {};
for (const [name, names] of Object.entries(parts)) sizes[name] = await measure(name, names);
await writeFile(
  new URL("../src/stage/sizes.json", import.meta.url),
  `${JSON.stringify(sizes, null, 2)}\n`,
);
console.log(sizes);
