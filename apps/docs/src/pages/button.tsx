import { Example } from "../components/example";
import { InlineCode, Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import Disabled from "../examples/button/disabled";
import disabledSource from "../examples/button/disabled?raw";
import LinkExample from "../examples/button/link";
import linkSource from "../examples/button/link?raw";
import Loading from "../examples/button/loading";
import loadingSource from "../examples/button/loading?raw";
import Sizes from "../examples/button/sizes";
import sizesSource from "../examples/button/sizes?raw";
import Variants from "../examples/button/variants";
import variantsSource from "../examples/button/variants?raw";
import IconOnlyExample from "../examples/button/icon-only";
import iconOnlySource from "../examples/button/icon-only?raw";
import IconsExample from "../examples/button/icons";
import iconsSource from "../examples/button/icons?raw";

const props: PropDoc[] = [
  {
    name: "variant",
    type: '"primary" | "secondary" | "ghost" | "destructive"',
    default: '"primary"',
    description: "How prominent the button is.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    default: '"md"',
    description: "Height and text size.",
  },
  {
    name: "loading",
    type: "boolean",
    default: "false",
    description: "Shows a spinner and blocks clicks. The button keeps keyboard focus.",
  },
  {
    name: "disabled",
    type: "boolean",
    default: "false",
    description: "Blocks clicks and removes the button from the tab order.",
  },
  {
    name: "className",
    type: "string",
    description: "Extra Tailwind classes. They win over the button's own.",
  },
];

export function ButtonPage() {
  return (
    <Page
      title="Button"
      stage="button"
      intro="Starts an action, such as saving a form or opening a dialog."
    >
      <Example
        title="Variants"
        description="Use one primary button per view, for the main action. Keep destructive for actions that remove something."
        component={Variants}
        source={variantsSource}
      />
      <Example
        title="Sizes"
        description="Medium suits most places. Use small in dense lists and toolbars."
        component={Sizes}
        source={sizesSource}
      />
      <Example
        title="Loading"
        description="Set loading while an action runs, so it can't be started twice. Change the label too, so everyone knows what is happening."
        component={Loading}
        source={loadingSource}
      />
      <Example
        title="Disabled"
        description="A disabled button can't explain itself. Where you can, leave the button on and say what is missing when it's pressed."
        component={Disabled}
        source={disabledSource}
      />
      <Example
        title="As a link"
        description="When pressing it goes to another page, use ButtonLink. It's a real link, so it can be opened in a new tab. Pass a router's link through render."
        component={LinkExample}
        source={linkSource}
      />
      <Example
        title="With icons"
        description="Put an icon from any package before the text. It gets the right size by itself."
        component={IconsExample}
        source={iconsSource}
      />
      <Example
        title="Icon only"
        description="IconButton is a square button. Name it with aria-label, and add a Tooltip if the icon alone could be unclear."
        component={IconOnlyExample}
        source={iconOnlySource}
      />
      <Section title="Props">
        <Text>
          Button also takes every prop of a <InlineCode>{"<button>"}</InlineCode>. Its type is{" "}
          <InlineCode>button</InlineCode> unless you set <InlineCode>type="submit"</InlineCode>.
        </Text>
        <PropsTable props={props} />
        <Text>
          <InlineCode>ButtonLink</InlineCode> takes <InlineCode>variant</InlineCode>,{" "}
          <InlineCode>size</InlineCode>, <InlineCode>className</InlineCode> and{" "}
          <InlineCode>render</InlineCode>, plus every prop of a link.
        </Text>
        <Text>
          <InlineCode>IconButton</InlineCode> takes the same props as Button, and needs an{" "}
          <InlineCode>aria-label</InlineCode>. While it loads, a spinner takes the icon's place.
        </Text>
      </Section>
    </Page>
  );
}
