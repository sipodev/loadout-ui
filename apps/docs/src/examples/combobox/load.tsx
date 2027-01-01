import { useEffect, useState } from "react";
import { Combobox } from "@/components/ui/combobox";
import { Field } from "@/components/ui/field";

/** Stands in for a request to your server. */
async function findPeople(text: string) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return ["Ada Lovelace", "Alan Turing", "Grace Hopper", "Katherine Johnson"]
    .filter((name) => name.toLowerCase().includes(text.trim().toLowerCase()))
    .map((name) => ({ value: name, label: name }));
}

type People = Awaited<ReturnType<typeof findPeople>>;

export default function LoadExample() {
  const [text, setText] = useState("");
  const [found, setFound] = useState<{ text: string; people: People }>();

  useEffect(() => {
    // An answer that comes after the next letter is too late.
    let isCurrent = true;
    void findPeople(text).then((people) => {
      if (isCurrent) setFound({ text, people });
    });
    return () => {
      isCurrent = false;
    };
  }, [text]);

  return (
    <Field label="Assign to" className="w-full max-w-sm">
      <Combobox
        items={found?.people ?? []}
        onSearch={setText}
        emptyText={found?.text === text ? "Nobody found" : "Searching"}
      />
    </Field>
  );
}
