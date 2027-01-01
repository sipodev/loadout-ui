import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Makes "@/" mean the src folder, as it says in tsconfig.json.
  resolve: { tsconfigPaths: true },
});
