/**
 * One statement: deletes only the given user's messages and conversations and
 * returns counts. Scoped by user_id on both tables so another user's rows are
 * never touched. Runs as a single statement (atomic on Postgres/PGLite).
 *
 * @param {string} userId
 * @returns {{ text: string, params: unknown[] }}
 */
export function clearWorkspaceQuery(userId) {
  return {
    text:
      "with deleted_messages as (\n" +
      "  delete from messages where user_id = $1 returning 1\n" +
      "), deleted_conversations as (\n" +
      "  delete from conversations where user_id = $1 returning 1\n" +
      ")\n" +
      "select\n" +
      "  (select count(*)::int from deleted_messages) as messages_deleted,\n" +
      "  (select count(*)::int from deleted_conversations) as conversations_deleted",
    params: [userId],
  };
}
