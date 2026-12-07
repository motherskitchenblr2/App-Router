/**
 * `/api/health` payload builder + DB liveness check.
 *
 * Honesty note: every chat provider this app ships is browser-local (Ollama,
 * an OpenAI-compatible server, in-browser WebGPU) — the URL/key live in the
 * user's `localStorage`, so the SERVER cannot probe them. We never fake a green
 * check: local providers are listed as `client` (checked by the browser, not
 * here), and only server-side config presence (e.g. `XAI_API_KEY`) is reported.
 */

/** The slice of `Sql` the liveness check needs (kept local so this module has
 * no runtime imports and can be unit-tested without a database). */
export interface HealthSql {
  query<T = Record<string, unknown>>(text: string, params?: unknown[]): Promise<T[]>;
}

export interface HealthBody {
  status: "ok" | "error";
  db: { ok: boolean };
  dbSource: string;
  providers: {
    /** Server-side config presence only — never a live probe. */
    server: { xai: "configured" | "not-configured" };
    /** Browser-local providers the server cannot honestly check. */
    client: string[];
  };
  timestamp: string;
}

const CLIENT_PROVIDERS = ["ollama", "openai-compatible", "webgpu"] as const;

/**
 * Real liveness check: one round trip. Works on both Neon (`pg`) and PGLite.
 * Failures are logged as a message only and reduced to `false` — no stack,
 * driver text, or connection details ever reach the response body.
 */
export async function checkDatabase(getSql: () => Promise<HealthSql>): Promise<boolean> {
  try {
    const sql = await getSql();
    await sql.query("select 1");
    return true;
  } catch (err) {
    console.error("[health] database check failed:", err instanceof Error ? err.message : err);
    return false;
  }
}

/** Build the status code + body from an injected DB result. */
export function buildHealthPayload(input: {
  dbOk: boolean;
  dbSource: string;
  env?: Record<string, string | undefined>;
  now?: Date;
}): { status: number; body: HealthBody } {
  const env = input.env ?? {};
  return {
    status: input.dbOk ? 200 : 503,
    body: {
      status: input.dbOk ? "ok" : "error",
      db: { ok: input.dbOk },
      dbSource: input.dbSource,
      providers: {
        server: { xai: env.XAI_API_KEY?.trim() ? "configured" : "not-configured" },
        client: [...CLIENT_PROVIDERS],
      },
      timestamp: (input.now ?? new Date()).toISOString(),
    },
  };
}
