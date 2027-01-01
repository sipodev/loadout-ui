import { useState } from "react";
import { Pagination } from "@/components/ui/pagination";

export default function BasicExample() {
  const [page, setPage] = useState(1);

  return (
    <div className="flex flex-col gap-3">
      <p>
        Page {page} of 12, with tasks {page * 10 - 9} to {page * 10}
      </p>
      <Pagination page={page} pageCount={12} onPageChange={setPage} />
    </div>
  );
}
