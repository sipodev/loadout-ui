# My app

A React app that starts with [Loadout UI](https://loadout-ui.web.app). Every component in
`src/components/ui` is yours to change.

| Command                         | What it does                                    |
| ------------------------------- | ----------------------------------------------- |
| `npm run dev`                   | Starts the app on your computer                 |
| `npm run build`                 | Checks the types and builds the app into `dist` |
| `npx loadoutui list`            | Shows every component, and the ones you have    |
| `npx loadoutui add date-picker` | Copies a component into `src/components/ui`     |
| `npx loadoutui diff`            | Shows how yours differ from the newest version  |
| `npx loadoutui update`          | Gets the newest version of your components      |
| `npx loadoutui apply <code>`    | Changes the look                                |

Make a look and get its code in the [customizer](https://loadout-ui.web.app/customizer).

| Folder              | What it holds                                                |
| ------------------- | ------------------------------------------------------------ |
| `src/components/ui` | The components from Loadout UI                               |
| `src/components`    | Examples built from them. Change them, or delete them        |
| `src/hooks`         | The look of the page, and whether the screen has enough room |
| `src/layouts`       | The header and footer around every page                      |
| `src/pages`         | The pages, which `src/app.tsx` gives their addresses         |
| `loadout.json`      | Your look and your components, for the `loadoutui` command   |
