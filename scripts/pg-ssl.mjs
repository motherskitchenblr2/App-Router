/**
 * `pg` 8 aliases `sslmode=prefer|require|verify-ca` to `verify-full` (stricter
 * than the name suggests) and logs a SECURITY WARNING on every connection.
 * Make the effective mode explicit so build and runtime logs stay clean and the
 * behaviour is the one actually in force.
 *
 * Shared by the app pool (src/lib/db.ts), Better Auth's pool and the
 * deploy-time migrator (scripts/migrate.mjs).
 */
/** @param {string} url @returns {string} */
export function normalizeSslMode(url) {
  try {
    const parsed = new URL(url);
    const mode = parsed.searchParams.get("sslmode");
    if (mode === "prefer" || mode === "require" || mode === "verify-ca") {
      parsed.searchParams.set("sslmode", "verify-full");
    }
    return parsed.toString();
  } catch {
    return url;
  }
}
