/**
 * One statement so the delete and re-insert commit together on both pg and
 * PGLite — a failure can never leave a conversation empty. An empty array
 * inserts no rows, so it doubles as "clear the thread".
 *
 * @param {string} conversationId
 * @param {string} userId
 * @param {{ role: string, content: string }[]} messages
 * @returns {{ text: string, params: unknown[] }}
 */
export function replaceMessagesQuery(conversationId, userId, messages) {
  return {
    text:
      "with removed as (delete from messages where conversation_id = $1 and user_id = $2)\n" +
      "insert into messages (id, conversation_id, user_id, role, content)\n" +
      "select gen_random_uuid()::text, $1, $2, m->>'role', m->>'content'\n" +
      "from jsonb_array_elements($3::jsonb) m",
    params: [conversationId, userId, JSON.stringify(messages)],
  };
}
