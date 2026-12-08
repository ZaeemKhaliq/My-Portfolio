import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Output to `build/` — Firebase Hosting (firebase.json) and the
// Azure Static Web Apps workflow both deploy from that folder.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "build",
  },
});
