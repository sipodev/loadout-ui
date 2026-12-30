// Every font the customizer offers. A browser downloads a font only when the page first uses it.
import "@fontsource/figtree/latin-400.css";
import "@fontsource/figtree/latin-500.css";
import "@fontsource/figtree/latin-600.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/geist/latin-400.css";
import "@fontsource/geist/latin-500.css";
import "@fontsource/geist/latin-600.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/fraunces/latin-400.css";
import "@fontsource/fraunces/latin-600.css";
import "@fontsource/source-serif-4/latin-400.css";
import "@fontsource/source-serif-4/latin-600.css";
import "@fontsource/pixelify-sans/latin-400.css";
import "@fontsource/press-start-2p/latin-400.css";
import "@fontsource/silkscreen/latin-400.css";
import "@fontsource/jersey-10/latin-400.css";
import "@fontsource/tiny5/latin-400.css";
import "@fontsource/space-grotesk/latin-400.css";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/chakra-petch/latin-400.css";
import "@fontsource/chakra-petch/latin-500.css";
import "@fontsource/exo-2/latin-400.css";
import "@fontsource/exo-2/latin-500.css";
import "@fontsource/dotgothic16/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/fira-code/latin-400.css";
import "@fontsource/fira-code/latin-500.css";
import "@fontsource/space-mono/latin-400.css";
import "@fontsource/space-mono/latin-700.css";
import "@fontsource/vt323/latin-400.css";
import "@fontsource/share-tech-mono/latin-400.css";

import type { FontId } from "loadoutui/loadout";

/**
 * How many bytes each font downloads: its Latin woff2 files, one for each weight. These are the
 * sizes in the @fontsource packages, so check them after an update.
 */
export const fontBytes: Record<FontId, number> = {
  figtree: 32292,
  inter: 71092,
  "dm-sans": 40348,
  geist: 39168,
  "ibm-plex-sans": 76684,
  fraunces: 36576,
  "source-serif-4": 45164,
  "pixelify-sans": 7124,
  "press-start-2p": 12012,
  silkscreen: 8000,
  "jersey-10": 12660,
  tiny5: 4400,
  "space-grotesk": 29640,
  "chakra-petch": 20076,
  "exo-2": 36812,
  dotgothic16: 9136,
  "ibm-plex-mono": 29792,
  "jetbrains-mono": 41300,
  "fira-code": 43764,
  "space-mono": 34188,
  vt323: 19580,
  "share-tech-mono": 13156,
};
