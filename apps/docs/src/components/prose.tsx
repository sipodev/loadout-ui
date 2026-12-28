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
