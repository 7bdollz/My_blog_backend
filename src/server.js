import app from "./app.js";

const port = Number(process.env.PORT) || 8080;
const server = app.listen(port, (error) => {
  if (error) {
    throw error;
  }
  console.log(`server running on port ${port}`);
});

const shutdown = (signal) => {
  console.log(`${signal} received, shutting down`);
  server.close(() => process.exit(0));
};

process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));
