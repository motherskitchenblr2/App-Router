import test from "node:test";
import assert from "node:assert/strict";

import { env, isWorkspacePreview, parseEnv, validateEnv } from "./env.server.ts";

test("parseEnv accepts empty env (missing optional vars are fine)", () => {
  const parsed = parseEnv({});
  assert.equal(parsed.DATABASE_URL, undefined);
  assert.equal(parsed.VITE_AUTH_ENABLED, undefined);
  assert.equal(parsed.GROK_PROJECT_ID, undefined);
});

test("parseEnv accepts a valid env", () => {
  const parsed = parseEnv({
    DATABASE_URL: "***REDACTED:database-url-with-password***",
    BETTER_AUTH_URL: "https://app.example.com",
    GROK_AUTH_ISSUER: "https://issuer.example.com",
    GROK_GATE_ORIGIN: "https://gate.example.com",
    GROK_CONNECTORS_URL: "https://connectors.example.com",
    VITE_AUTH_ENABLED: "false",
    GROK_PROJECT_ID: "proj-123",
    XAI_API_KEY: "secret-key",
    NODE_ENV: "production",
  });
  assert.equal(parsed.DATABASE_URL, "***REDACTED:database-url-with-password***");
  assert.equal(parsed.VITE_AUTH_ENABLED, "false");
  assert.equal(parsed.NODE_ENV, "production");
});

test("parseEnv treats blank strings as missing", () => {
  const parsed = parseEnv({
    DATABASE_URL: "   ",
    VITE_AUTH_ENABLED: "",
    GROK_PROJECT_ID: "  ",
  });
  assert.equal(parsed.DATABASE_URL, undefined);
  assert.equal(parsed.VITE_AUTH_ENABLED, undefined);
  assert.equal(parsed.GROK_PROJECT_ID, undefined);
});

test("parseEnv throws readable aggregated error for invalid values", () => {
  assert.throws(
    () =>
      parseEnv({
        DATABASE_URL: "not-a-url",
        VITE_AUTH_ENABLED: "maybe",
        NODE_ENV: "staging",
      }),
    (err: unknown) => {
      assert(err instanceof Error);
      assert.match(err.message, /^Invalid environment:/);
      assert.match(err.message, /DATABASE_URL:/);
      assert.match(err.message, /VITE_AUTH_ENABLED:/);
      assert.match(err.message, /NODE_ENV:/);
      assert.equal(err.message.includes("\n"), false);
      return true;
    },
  );
});

test("parseEnv never includes secret values in errors", () => {
  const secret = "***REDACTED:generic-credential***";
  try {
    parseEnv({
      GROK_CONNECTORS_URL: secret,
      VITE_AUTH_ENABLED: secret,
    });
    assert.fail("expected parseEnv to throw");
  } catch (err) {
    assert(err instanceof Error);
    assert.doesNotMatch(err.message, /super-secret-token-DO-NOT-LEAK/);
    assert.match(err.message, /GROK_CONNECTORS_URL:/);
    assert.match(err.message, /VITE_AUTH_ENABLED:/);
  }
});

test("validateEnv defaults to process.env and accepts current env", () => {
  const parsed = validateEnv({ NODE_ENV: "test" });
  assert.equal(parsed.NODE_ENV, "test");
});

test("env() reads trimmed values and isWorkspacePreview uses GROK_PROJECT_ID", () => {
  const prev = process.env.GROK_PROJECT_ID;
  try {
    process.env.GROK_PROJECT_ID = "  proj  ";
    assert.equal(env("GROK_PROJECT_ID"), "proj");
    assert.equal(isWorkspacePreview(), false);
    delete process.env.GROK_PROJECT_ID;
    assert.equal(env("GROK_PROJECT_ID"), undefined);
    assert.equal(isWorkspacePreview(), true);
  } finally {
    if (prev === undefined) delete process.env.GROK_PROJECT_ID;
    else process.env.GROK_PROJECT_ID = prev;
  }
});
