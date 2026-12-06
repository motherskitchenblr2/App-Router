/**
 * `pg` 8 treats `sslmode=prefer|require|verify-ca` as `verify-full` and logs a
 * SECURITY WARNING on every connection. Make the mode explicit so build and
 * runtime logs stay clean and the behaviour is the one actually in force.
 *
 * Shared by the app pool, Better Auth's pool and the deploy migrator.
 */
/** @param {string} url @returns {string} */
export function normalizeSslMode(url) {
  const parsed = new URL(url);
  const mode = parsed.searchParams.get("sslmode");
  if (mode === "prefer" || mode === "require" || mode === "verify-ca") {
    parsed.searchParams.set("sslmode", "verify-full");
  }
  return parsed.toString();
}
