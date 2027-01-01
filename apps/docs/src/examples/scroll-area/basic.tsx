import { ScrollArea } from "@/components/ui/scroll-area";

const versions = Array.from({ length: 24 }, (_, index) => `Version 1.${24 - index}`);

export default function BasicExample() {
  return (
    <ScrollArea aria-label="Versions" className="h-48 w-full max-w-xs rounded-theme bg-muted p-3">
      <ul className="flex flex-col gap-2">
        {versions.map((version) => (
          <li key={version}>{version}</li>
        ))}
      </ul>
    </ScrollArea>
  );
}
