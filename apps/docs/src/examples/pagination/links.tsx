import { Pagination } from "@/components/ui/pagination";
import { Link, useSearchParams } from "react-router";

export default function LinksExample() {
  const [params] = useSearchParams();
  const page = Number(params.get("page") ?? 1);

  return (
    <Pagination
      aria-label="Pages of results"
      page={page}
      pageCount={5}
      render={(target) => <Link to={`?page=${target}`} preventScrollReset />}
    />
  );
}
