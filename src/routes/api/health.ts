import { createFileRoute } from "@tanstack/react-router";
import { dbSource, getSql } from "@/lib/db";
import { buildHealthPayload, checkDatabase } from "@/lib/server/health";

export const Route = createFileRoute("/api/health")({
  server: {
    handlers: {
      GET: async () => {
        const dbOk = await checkDatabase(() => getSql());
        const { status, body } = buildHealthPayload({ dbOk, dbSource, env: process.env });
        return Response.json(body, {
          status,
          headers: { "cache-control": "no-store" },
        });
      },
    },
  },
});
