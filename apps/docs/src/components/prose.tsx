import type { ReactNode } from "react";
import { Heading } from "loadoutui";

export function Page({
  title,
  intro,
  children,
}: {
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="max-w-3xl">
      <Heading level={1}>{title}</Heading>
      <p className="mt-3 max-w-prose text-lg text-muted-foreground">{intro}</p>
      {children}
    </article>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12 flex flex-col gap-4">
      <Heading level={2} size="md">
        {title}
      </Heading>
      {children}
    </section>
  );
}

export function Text({ children }: { children: ReactNode }) {
  return <p className="max-w-prose leading-relaxed">{children}</p>;
}

export function InlineCode({ children }: { children: ReactNode }) {
  return <code className="bg-muted px-1 py-0.5 font-mono text-[0.9em]">{children}</code>;
}

export function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    // Focusable so keyboard users can scroll long lines.
    <section
      tabIndex={0}
      aria-label={label}
      className="focus-ring overflow-x-auto border-theme rounded-theme border-border bg-surface p-4 text-surface-foreground"
    >
      <pre className="font-mono text-sm leading-relaxed">
        <code>{code.trim()}</code>
      </pre>
    </section>
  );
}
