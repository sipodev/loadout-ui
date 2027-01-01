import { Example } from "../components/example";
import { Page, Section, Text } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/table/basic";
import basicSource from "../examples/table/basic?raw";
import SortExample from "../examples/table/sort";
import sortSource from "../examples/table/sort?raw";
import SelectExample from "../examples/table/select";
import selectSource from "../examples/table/select?raw";

const props: PropDoc[] = [
  {
    name: "size",
    type: '"sm" | "md"',
    description: "How much room the rows take.",
    default: '"md"',
  },
  {
    name: "striped",
    type: "boolean",
    description: "Gives every other row a background.",
    default: "false",
  },
  {
    name: "TableHead numeric, TableCell numeric",
    type: "boolean",
    description: "Lines numbers up on the right.",
    default: "false",
  },
  {
    name: "TableHead sort",
    type: '"ascending" | "descending" | "none"',
    description: "How the rows are sorted by this column now.",
  },
  { name: "TableHead onSort", type: "() => void", description: "Makes the title a button." },
  {
    name: "TableRow selected",
    type: "boolean",
    description: "Marks a picked row.",
    default: "false",
  },
];

export function TablePage() {
  return (
    <Page title="Table" stage="table" intro={"Rows and columns, for data people compare."}>
      <Example
        title="Basic"
        description={"A table wider than the page scrolls sideways on its own."}
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="Sorting"
        description={
          "Give a TableHead sort and onSort. It draws the button and the arrow, and you sort the rows."
        }
        component={SortExample}
        source={sortSource}
      />
      <Example
        title="Picking rows"
        description={"Mark picked rows with selected, and put a Checkbox in each row."}
        component={SelectExample}
        source={selectSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
        <Text>
          {
            'Name every table with a TableCaption or aria-label. In each row, make the cell that names it a TableHead with scope="row".'
          }
        </Text>
      </Section>
    </Page>
  );
}
