import { auth } from "@cashory-demo/auth";
import { env } from "@cashory-demo/env/server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

const app = new Hono();

app.use(logger()).use(
  "/*",
  cors({
    origin: env.CORS_ORIGIN,
    allowMethods: ["GET", "POST", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);

app.on(["GET", "POST"], "/api/auth/*", (c) => {
  return auth.handler(c.req.raw);
});

app.onError((error, c) => {
  console.error("[SERVER ERROR]:", error);
  return c.json(
    {
      error: error.message ?? "Internal server error",
      ...(env.NODE_ENV === "development" ? { stack: error.stack } : {}),
    },
    500,
  );
});

app.notFound((c) => {
  return c.json({ error: "Not found", path: c.req.path }, 404);
});

export type AppType = typeof app;

export default app;
