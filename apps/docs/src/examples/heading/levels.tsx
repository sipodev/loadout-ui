import { Heading } from "@/components/ui/heading";

export default function LevelsExample() {
  return (
    <div className="flex flex-col gap-3">
      <Heading level={3} size="xl">
        Extra large
      </Heading>
      <Heading level={3} size="lg">
        Large
      </Heading>
      <Heading level={3} size="md">
        Medium
      </Heading>
      <Heading level={3} size="sm">
        Small
      </Heading>
    </div>
  );
}
