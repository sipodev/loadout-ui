import { Commands } from "../components/commands";
import { Example } from "../components/example";
import { InlineCode, Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import ButtonIcons from "../examples/button/icons";
import buttonIconsSource from "../examples/button/icons?raw";
import InputIcons from "../examples/input/icons";
import inputIconsSource from "../examples/input/icons?raw";
import ProviderExample from "../examples/icons/provider";
import providerSource from "../examples/icons/provider?raw";

const iconSet: PropDoc[] = [
  { name: "check", type: "component", description: "Ticks, picked options and success messages." },
  { name: "minus", type: "component", description: "A Checkbox that is partly on." },
  { name: "close", type: "component", description: "The close button of a Dialog or message." },
  { name: "alert", type: "component", description: "Error messages." },
  {
    name: "chevronDown",
    type: "component",
    description: "Every arrow, such as the one on a Select.",
  },
];

export function IconsPage() {
  return (
    <Page
      title="Icons"
      intro="Components have room for icons, and you choose the package they come from."
    >
      <Section title="Pick a package">
        <Text>
          Any package with React components that draw an <InlineCode>{"<svg>"}</InlineCode> works.
          These pages use Lucide.
        </Text>
        <Commands label="install command" start="add" rest="lucide-react" />
      </Section>
      <Example
        title="Beside text"
        description="Put an icon next to the text in a Button, MenuItem, Tab or Select option. It gets the right size, unless you give it a size class such as size-5."
        component={ButtonIcons}
        source={buttonIconsSource}
      />
      <Example
        title="Inside an input"
        description="Input has a place for an icon at each end."
        component={InputIcons}
        source={inputIconsSource}
      />
      <Example
        title="Icons the components draw"
        description="Some components draw an icon themselves, such as the tick in a Checkbox. They come from your loadout's package, and you can change them in src/components/ui/icon/icons.tsx. To use others in one part of an app, put an IconProvider around it."
        component={ProviderExample}
        source={providerSource}
      />
      <Section title="Props">
        <Text>
          <InlineCode>IconProvider</InlineCode> takes <InlineCode>icons</InlineCode> with the names
          below. Leave a name out to keep the icon it has. You can change the icons at any time.
        </Text>
        <PropsTable props={iconSet} />
      </Section>
    </Page>
  );
}
