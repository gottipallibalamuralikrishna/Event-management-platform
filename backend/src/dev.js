import http from "http";
import path from "path";
import { createServer as createViteServer } from "vite";
import { attachErrorHandler, createApp } from "./app.js";
import { backendRoot } from "./lib/prisma.js";

// One server for everything: the API routes plus the React app from Vite in
// middleware mode, so hot reload works without opening a second port.
const app = createApp();
const server = http.createServer(app);

const vite = await createViteServer({
  root: path.join(backendRoot, "..", "frontend"),
  appType: "spa",
  server: { middlewareMode: true, hmr: { server } },
});

app.use(vite.middlewares);
attachErrorHandler(app);

const port = Number(process.env.PORT || 4000);
server.listen(port, () => {
  console.log(`Northstar dev server on http://localhost:${port}`);
});
