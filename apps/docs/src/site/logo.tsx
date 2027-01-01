/** A filled slot, seven pixels wide, and the light on it. */
const gem = "M1 0h5v1h1v5h-1v1h-5v-1h-1v-5h1z";
const shine = "M1 1h2v1h-1v1h-1z";

const gems = [
  { at: "translate(0 0)", color: "#1f4fe0", light: "#6f9bff" },
  { at: "translate(0 9)", color: "#22b573", light: "#8df0bd" },
  { at: "translate(9 9)", color: "#ffcf33", light: "#fff0a8" },
];

/**
 * The logo: three equipped slots that form an L, and an empty one for your own loadout. The files in
 * `public` have the same pixels. Sizes that are a multiple of 16 keep every pixel sharp.
 */
export function Logo({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" shapeRendering="crispEdges" className={className}>
      {gems.map(({ at, color, light }) => (
        <g key={at} transform={at}>
          <path d={gem} fill={color} />
          <path d={shine} fill={light} />
        </g>
      ))}
      <path
        d="M9 0h2v1h-1v1h-1z M14 0h2v2h-1v-1h-1z M9 5h1v1h1v1h-2z M15 5h1v2h-2v-1h1z"
        fill="currentColor"
      />
    </svg>
  );
}

/** One slot of the logo, in the main colour of the loadout around it. */
export function Gem({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 7 7" shapeRendering="crispEdges" className={className}>
      <path d={gem} className="fill-primary" />
      <path d={shine} className="fill-white/55" />
    </svg>
  );
}
