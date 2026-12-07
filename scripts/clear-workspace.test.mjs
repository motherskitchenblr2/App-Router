import assert from "node:assert/strict";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { clearWorkspaceQuery } from "./clear-workspace-sql.mjs";

async function freshDb() {
  const db = new PGlite();
  await db.query(`
    create table conversations (
      id text primary key,
      user_id text not null,
      title text not null default 'New conversation',
      model_id text not null,
      provider_id text not null,
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now()
    )
  `);
  await db.query(`
    create table messages (
      id text primary key,
      conversation_id text not null references conversations (id) on delete cascade,
      user_id text not null,
      role text not null,
      content text not null,
      created_at timestamptz not null default now()
    )
  `);
  return db;
}

async function seed(db) {
  await db.query(
    `insert into conversations (id, user_id, title, model_id, provider_id) values
      ('c1', 'u1', 'One', 'm', 'p'),
      ('c2', 'u1', 'Two', 'm', 'p'),
      ('c3', 'u2', 'Theirs', 'm', 'p')`,
  );
  await db.query(
    `insert into messages (id, conversation_id, user_id, role, content) values
      ('m1', 'c1', 'u1', 'user', 'hi'),
      ('m2', 'c1', 'u1', 'assistant', 'hello'),
      ('m3', 'c2', 'u1', 'user', 'yo'),
      ('m4', 'c3', 'u2', 'user', 'secret'),
      ('m5', 'c3', 'u2', 'assistant', 'still secret')`,
  );
}

test("clears only the caller workspace and returns counts", async () => {
  const db = await freshDb();
  try {
    await seed(db);
    const { text, params } = clearWorkspaceQuery("u1");
    const res = await db.query(text, params);

    assert.deepEqual(res.rows, [{ messages_deleted: 3, conversations_deleted: 2 }]);

    const remaining = await db.query(
      `select id, user_id from conversations order by id`,
    );
    assert.deepEqual(remaining.rows, [{ id: "c3", user_id: "u2" }]);

    const remainingMsgs = await db.query(
      `select id, user_id, content from messages order by id`,
    );
    assert.deepEqual(remainingMsgs.rows, [
      { id: "m4", user_id: "u2", content: "secret" },
      { id: "m5", user_id: "u2", content: "still secret" },
    ]);
  } finally {
    await db.close();
  }
});

test("empty workspace returns zero counts and touches nothing else", async () => {
  const db = await freshDb();
  try {
    await seed(db);
    const { text, params } = clearWorkspaceQuery("nobody");
    const res = await db.query(text, params);
    assert.deepEqual(res.rows, [{ messages_deleted: 0, conversations_deleted: 0 }]);

    const total = await db.query(`select count(*)::int as n from messages`);
    assert.equal(total.rows[0].n, 5);
  } finally {
    await db.close();
  }
});
