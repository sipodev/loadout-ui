import type { ReactNode } from "react";
import { Heading } from "@/components/ui/heading";

import { Equip } from "./equip";
import { Inspection } from "../stage/inspection";
import { stages } from "../stage/stages";

export function Page({
  title,
  intro,
  stage: name,
  equip = name,
  children,
}: {
  title: string;
  intro: ReactNode;
  /** The component to put on the inspection stage, by the end of its page's path. */
  stage?: string;
  /** The component that the page's command adds. The same one, unless the page says another. */
  equip?: string | undefined;
  children: ReactNode;
}) {
  const stage = name === undefined ? undefined : stages[name];
  return (
    <article className="max-w-5xl">
      {/* The search moves focus to a heading, which needs a tabIndex for that. */}
      <Heading level={1} tabIndex={-1} className="outline-hidden">
        {title}
      </Heading>
      <p className="mt-3 max-w-prose text-lg text-muted-foreground">{intro}</p>
      {name !== undefined && stage && (
        <div className="mt-6">
          <Inspection name={name} title={title} stage={stage} />
        </div>
      )}
      <div className="max-w-3xl">
        {equip !== undefined && <Equip name={equip} />}
        {children}
      </div>
    </article>
  );
}

/** The id of a heading, for links to it. */
export const headingId = (title: string) => title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-");

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section
      id={headingId(title)}
      className="mt-12 flex scroll-mt-28 sm:scroll-mt-20 flex-col gap-4"
    >
      <Heading level={2} size="md" tabIndex={-1} className="outline-hidden">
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
