import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// NOTE: for GitHub Pages project sites the app is served from
// https://<user>.github.io/<repo>/  — so `base` must be "/<repo>/".
// Set it via env when deploying:  VITE_BASE=/sakshi-portfolio/ npm run build
// Locally and for user/root sites, "/" is correct.
export default defineConfig({
  base: process.env.VITE_BASE ?? "/",
  plugins: [react()],
});
