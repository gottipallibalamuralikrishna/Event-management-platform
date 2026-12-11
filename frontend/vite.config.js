import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Express serves the app on port 4000 (see backend/src/dev.js), so this config
// only needs the React plugin. Build with `npm run build`.
export default defineConfig({
  plugins: [react()],
});
