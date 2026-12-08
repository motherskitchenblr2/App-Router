import test from "node:test";
import assert from "node:assert/strict";
import { isFeatureEnabled, __resetFlags } from "../src/lib/feature-flags.ts";
import { parseEnv } from "../src/lib/env.server.ts";

test("parseEnv parses FEATURE_FLAGS JSON string", () => {
  const parsed = parseEnv({
    FEATURE_FLAGS: '{"newModelPicker":true,"darkMode":false,"betaAnalytics":true}',
  });
  assert.deepEqual(parsed.FEATURE_FLAGS, {
    newModelPicker: true,
    darkMode: false,
    betaAnalytics: true,
  });
});

test("parseEnv treats missing FEATURE_FLAGS as empty object", () => {
  const parsed = parseEnv({});
  assert.deepEqual(parsed.FEATURE_FLAGS, {});
});

test("parseEnv treats blank FEATURE_FLAGS as empty object", () => {
  const parsed = parseEnv({ FEATURE_FLAGS: "   " });
  assert.deepEqual(parsed.FEATURE_FLAGS, {});
});

test("parseEnv throws on invalid JSON in FEATURE_FLAGS", () => {
  assert.throws(
    () => parseEnv({ FEATURE_FLAGS: "not-json" }),
    (err: unknown) => err instanceof Error && err.message.includes("FEATURE_FLAGS must be valid JSON"),
  );
});

test("isFeatureEnabled returns true for explicitly enabled flag", () => {
  __resetFlags();
  process.env.FEATURE_FLAGS = '{"testFlag":true}';
  try {
    assert.equal(isFeatureEnabled("testFlag"), true);
  } finally {
    delete process.env.FEATURE_FLAGS;
    __resetFlags();
  }
});

test("isFeatureEnabled returns false for explicitly disabled flag", () => {
  __resetFlags();
  process.env.FEATURE_FLAGS = '{"testFlag":false}';
  try {
    assert.equal(isFeatureEnabled("testFlag"), false);
  } finally {
    delete process.env.FEATURE_FLAGS;
    __resetFlags();
  }
});

test("isFeatureEnabled returns false for missing flag", () => {
  __resetFlags();
  process.env.FEATURE_FLAGS = '{"otherFlag":true}';
  try {
    assert.equal(isFeatureEnabled("missingFlag"), false);
  } finally {
    delete process.env.FEATURE_FLAGS;
    __resetFlags();
  }
});

test("isFeatureEnabled returns false when FEATURE_FLAGS not set", () => {
  __resetFlags();
  delete process.env.FEATURE_FLAGS;
  try {
    assert.equal(isFeatureEnabled("anyFlag"), false);
  } finally {
    __resetFlags();
  }
});

test("isFeatureEnabled caches flags after first call", () => {
  __resetFlags();
  process.env.FEATURE_FLAGS = '{"cachedFlag":true}';
  try {
    assert.equal(isFeatureEnabled("cachedFlag"), true);
    // Change env — should still return cached value
    process.env.FEATURE_FLAGS = '{"cachedFlag":false}';
    assert.equal(isFeatureEnabled("cachedFlag"), true);
  } finally {
    delete process.env.FEATURE_FLAGS;
    __resetFlags();
  }
});

test("__resetFlags clears cache", () => {
  __resetFlags();
  process.env.FEATURE_FLAGS = '{"resetFlag":true}';
  try {
    assert.equal(isFeatureEnabled("resetFlag"), true);
    __resetFlags();
    process.env.FEATURE_FLAGS = '{"resetFlag":false}';
    assert.equal(isFeatureEnabled("resetFlag"), false);
  } finally {
    delete process.env.FEATURE_FLAGS;
    __resetFlags();
  }
});