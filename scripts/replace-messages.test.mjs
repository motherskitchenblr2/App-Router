import assert from "node:assert/strict";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { replaceMessagesQuery } from "./replace-messages-sql.mjs";

/** Real Postgres (WASM) with the messages schema the app expects. */
async function freshDb() {
  const db = new PGlite();
  await db.query(`
    create table messages (
      id text primary key,
      conversation_id text not null,
      user_id text not null,
      role text not null,
      content text not null
    )
  `);
  return db;
}

async function insertStale(db) {
  await db.query(
    `insert into messages (id, conversation_id, user_id, role, content) values
      ('stale-1', 'c1', 'u1', 'user', 'old prompt'),
      ('other-1', 'c2', 'u2', 'user', 'not mine')`,
  );
}

test("replaces a thread atomically and leaves other users alone", async () => {
  const db = await freshDb();
  try {
    await insertStale(db);

    const { text, params } = replaceMessagesQuery("c1", "u1", [
      { role: "user", content: "hi" },
      { role: "assistant", content: "hello" },
    ]);
    await db.query(text, params);

    const mine = await db.query(
      `select role, content from messages where conversation_id = 'c1' and user_id = 'u1' order by role`,
    );
    assert.deepEqual(mine.rows, [
      { role: "assistant", content: "hello" },
      { role: "user", content: "hi" },
    ]);

    const others = await db.query(
      `select id from messages where conversation_id = 'c2' and user_id = 'u2'`,
    );
    assert.equal(others.rows.length, 1, "another user's row was not touched");
  } finally {
    await db.close();
  }
});

test("an empty message list clears just that thread", async () => {
  const db = await freshDb();
  try {
    await insertStale(db);

    const { text, params } = replaceMessagesQuery("c1", "u1", []);
    await db.query(text, params);

    const rows = await db.query(`select conversation_id, user_id from messages`);
    assert.deepEqual(rows.rows, [{ conversation_id: "c2", user_id: "u2" }]);
  } finally {
    await db.close();
  }
});
