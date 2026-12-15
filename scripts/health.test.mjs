import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildHealthPayload,
  checkDatabase,
} from "../src/lib/server/health.ts";

const NOW = new Date("2026-12-07T10:00:00.000Z");

test("db ok -> 200 ok payload, config presence only, no secret values", () => {
  const secret = "***REDACTED:generic-credential***";
  const { status, body } = buildHealthPayload({
    dbOk: true,
    dbSource: "neon",
    env: { XAI_API_KEY: secret },
    now: NOW,
  });

  assert.equal(status, 200);
  assert.equal(body.status, "ok");
  assert.deepEqual(body.db, { ok: true });
  assert.equal(body.dbSource, "neon");
  assert.equal(body.providers.server.xai, "configured");
  assert.ok(body.providers.client.includes("ollama"));
  assert.equal(body.timestamp, NOW.toISOString());

  const json = JSON.stringify(body);
  assert.ok(!json.includes(secret), "payload must not leak the key");
});

test("db error -> 503 error payload", () => {
  const { status, body } = buildHealthPayload({
    dbOk: false,
    dbSource: "pglite",
    env: {},
    now: NOW,
  });

  assert.equal(status, 503);
  assert.equal(body.status, "error");
  assert.deepEqual(body.db, { ok: false });
  assert.equal(body.dbSource, "pglite");
  assert.equal(body.providers.server.xai, "not-configured");
  assert.equal(body.timestamp, NOW.toISOString());
});

test("checkDatabase runs select 1 and maps failures to false", async () => {
  const statements = [];
  const ok = await checkDatabase(async () => ({
    async query(text) {
      statements.push(text);
      return [{ "?column?": 1 }];
    },
  }));
  assert.equal(ok, true);
  assert.deepEqual(statements, ["select 1"]);

  const failed = await checkDatabase(async () => {
    throw new Error("connection refused");
  });
  assert.equal(failed, false);
});
