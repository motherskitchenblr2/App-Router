import { z } from "zod";

type EnvRecord = Record<string, string | undefined>;

function emptyToUndef(value: unknown) {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  return trimmed === "" ? undefined : trimmed;
}

const optionalUrl = z.preprocess(emptyToUndef, z.string().url().optional());
const optionalBool = z.preprocess(
  emptyToUndef,
  z.enum(["true", "false"]).optional(),
);
const optionalString = z.preprocess(emptyToUndef, z.string().min(1).optional());
const optionalNodeEnv = z.preprocess(
  emptyToUndef,
  z.enum(["development", "test", "production"]).optional(),
);

const envSchema = z.object({
  DATABASE_URL: optionalUrl,
  BETTER_AUTH_URL: optionalUrl,
  GROK_AUTH_ISSUER: optionalUrl,
  GROK_GATE_ORIGIN: optionalUrl,
  GROK_CONNECTORS_URL: optionalUrl,
  VITE_AUTH_ENABLED: optionalBool,
  GROK_AUTH_CLIENT_ID: optionalString,
  GROK_AUTH_CLIENT_SECRET: optionalString,
  BETTER_AUTH_SECRET: optionalString,
  GROK_CONNECTOR_ACCESS_TOKEN: optionalString,
  GROK_PROJECT_ID: optionalString,
  XAI_API_KEY: optionalString,
  NODE_ENV: optionalNodeEnv,
  FEATURE_FLAGS: z.preprocess(
    emptyToUndef,
    z.string().optional().transform((val) => {
      if (!val) return {};
      try {
        return JSON.parse(val);
      } catch {
        throw new Error("FEATURE_FLAGS must be valid JSON");
      }
    }),
  ),
});

export type ServerEnv = z.infer<typeof envSchema>;

function formatIssues(issues: z.ZodIssue[]): string {
  return issues
    .map((issue) => {
      const key = issue.path.length > 0 ? issue.path.join(".") : "env";
      return `${key}: ${issue.message}`;
    })
    .join("; ");
}

/**
 * Parse/validate a process.env-like record. Pure: does not read process.env
 * and never includes secret values in errors (only key names and reasons).
 */
export function parseEnv(record: EnvRecord): ServerEnv {
  const result = envSchema.safeParse(record);
  if (!result.success) {
    throw new Error(`Invalid environment: ${formatIssues(result.error.issues)}`);
  }
  return result.data;
}

/** Validate server env. Defaults to process.env; runs at module load. */
export function validateEnv(record: EnvRecord = process.env as EnvRecord): ServerEnv {
  return parseEnv(record);
}

export function env(key: string): string | undefined {
  const v = process.env[key]?.trim();
  return v || undefined;
}

/**
 * Workspace preview vs deployed app. The deployer writes GROK_PROJECT_ID on
 * every publish; the sandbox preview never has it. Single source of truth for
 * the split — gate audience, gate endpoints and connector-token semantics all
 * key off this predicate.
 */
export function isWorkspacePreview(): boolean {
  return !env("GROK_PROJECT_ID");
}

// Boot-time validation: fail fast on invalid present values, never on missing.
validateEnv();
