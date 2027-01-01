import { Example } from "../components/example";
import { Page, Section } from "../components/prose";
import { type PropDoc, PropsTable } from "../components/props-table";
import BasicExample from "../examples/pagination/basic";
import basicSource from "../examples/pagination/basic?raw";
import LinksExample from "../examples/pagination/links";
import linksSource from "../examples/pagination/links?raw";

const props: PropDoc[] = [
  { name: "page", type: "number", description: "The page that shows now. The first page is 1." },
  { name: "pageCount", type: "number", description: "How many pages there are." },
  {
    name: "onPageChange",
    type: "(page: number) => void",
    description: "Called with the page someone picked.",
  },
  {
    name: "href",
    type: "(page: number) => string",
    description: "Makes the pages links to these addresses.",
  },
  {
    name: "render",
    type: "(page: number) => ReactElement",
    description: "Makes the pages a router's links.",
  },
  {
    name: "siblings",
    type: "number",
    description: "How many pages show on each side of the current one.",
    default: "1",
  },
  {
    name: "labels",
    type: "{ previous?: string; next?: string; page?: (page: number) => string }",
    description: "What screen readers say, in another language.",
  },
];

export function PaginationPage() {
  return (
    <Page title="Pagination" stage="pagination" intro={"Moves between the pages of a long list."}>
      <Example
        title="Basic"
        description={"The buttons stay in place while people move through the pages."}
        component={BasicExample}
        source={basicSource}
      />
      <Example
        title="As links"
        description={
          "Return a link for every page, so people can share one or open it in a new tab."
        }
        component={LinksExample}
        source={linksSource}
      />
      <Section title="Props">
        <PropsTable props={props} />
      </Section>
    </Page>
  );
}
