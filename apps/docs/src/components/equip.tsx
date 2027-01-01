import { useState } from "react";

import { CodeBlock } from "./code-block";
import { Commands } from "./commands";
import { InlineCode, Section, Text } from "./prose";

/** The files of every component, as the command copies them. Each loads when someone opens it. */
const sources = import.meta.glob<string>(
  [
    "../../../../packages/components/src/components/ui/*/*.{ts,tsx}",
    "!**/*.test.tsx",
    "!**/index.ts",
  ],
  { query: "?raw", import: "default" },
);

interface SourceFile {
  path: string;
  text: string;
}

async function readSources(name: string): Promise<SourceFile[]> {
  const folder = `/components/ui/${name}/`;
  const files = Object.entries(sources).filter(([path]) => path.includes(folder));
  return Promise.all(
    files.map(async ([path, load]) => ({
      path: `src${path.slice(path.indexOf(folder))}`,
      text: await load(),
    })),
  );
}

/** The command that copies a component into a project, and the files it copies. */
export function Equip({ name }: { name: string }) {
  const [files, setFiles] = useState<SourceFile[]>();

  return (
    <Section title="Equip it">
      <Text>
        This copies it into <InlineCode>{`src/components/ui/${name}`}</InlineCode>, with everything
        it needs. The files are yours to change.
      </Text>
      <Commands label="equip command" start="run" rest={`loadoutui@latest add ${name}`} />
      <details
        onToggle={async (event) => {
          if (event.currentTarget.open && !files) setFiles(await readSources(name));
        }}
      >
        <summary className="w-fit cursor-pointer rounded-theme-sm font-medium focus-ring">
          Show its source code
        </summary>
        <div className="mt-4 flex flex-col gap-4">
          {files?.map(({ path, text }) => (
            <div key={path} className="flex flex-col gap-2">
              <p className="font-mono text-sm break-all">{path}</p>
              <div className="max-h-[32rem] overflow-y-auto rounded-theme scrollbar-theme">
                <CodeBlock label={path} code={text} />
              </div>
            </div>
          ))}
        </div>
      </details>
    </Section>
  );
}
