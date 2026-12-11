import { attachErrorHandler, createApp, serveBuiltFrontend } from "./app.js";

const app = createApp();
serveBuiltFrontend(app);
attachErrorHandler(app);

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  console.log(`Northstar running on http://localhost:${port}`);
});
