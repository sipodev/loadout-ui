import type { ComponentType } from "react";

import { CodeBlock } from "./code-block";
import { Section, Text } from "./prose";

interface ExampleProps {
  title: string;
  description: string;
  /** The example component, and the same file's source, so the code shown is the code running. */
  component: ComponentType;
  source: string;
}

export function Example({ title, description, component: Component, source }: ExampleProps) {
  return (
    <Section title={title}>
      <Text>{description}</Text>
      <div className="flex flex-wrap items-center gap-3 border-theme rounded-theme border-border p-6">
        <Component />
      </div>
      <CodeBlock code={source} label={`${title} code`} />
    </Section>
  );
}
