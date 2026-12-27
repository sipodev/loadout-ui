export interface PropDoc {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export function PropsTable({ props }: { props: PropDoc[] }) {
  return (
    <section className="focus-ring overflow-x-auto" tabIndex={0} aria-label="Props">
      <table className="w-full min-w-xl border-collapse text-left text-sm">
        <thead>
          <tr className="border-b-theme border-border">
            {["Prop", "Type", "Default", "Description"].map((title) => (
              <th key={title} scope="col" className="py-2 pr-4 font-medium">
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {props.map((prop) => (
            <tr key={prop.name} className="border-b border-border align-top">
              <th scope="row" className="py-3 pr-4 font-mono font-normal">
                {prop.name}
              </th>
              <td className="py-3 pr-4 font-mono text-muted-foreground">{prop.type}</td>
              <td className="py-3 pr-4 font-mono text-muted-foreground">
                {prop.default ?? "None"}
              </td>
              <td className="py-3">{prop.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
