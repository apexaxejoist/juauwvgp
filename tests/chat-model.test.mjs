import assert from "node:assert/strict";
import test from "node:test";
import {
  appendMessage,
  formatDay,
  GREETING,
  initialMessages,
  isMessage,
  MAX_MESSAGES,
  restoreMessages,
} from "../src/components/chat-model.ts";

const now = new Date(2026, 6, 10, 12).getTime();
const greeting = initialMessages(now);
const userMessage = {
  id: "test-user",
  text: "Я готов.",
  sentAt: now + 1000,
  outgoing: true,
};

test("a new conversation contains only the requested greeting", () => {
  assert.equal(greeting.length, 1);
  assert.equal(greeting[0].text, "Привет. Ты хотел что-то?");
  assert.equal(greeting[0].outgoing, false);
});

test("valid conversations survive a storage round trip", () => {
  const messages = appendMessage(greeting, userMessage);
  assert.deepEqual(restoreMessages(JSON.stringify(messages), now), messages);
});

test("missing, malformed, and structurally invalid storage safely reset", () => {
  for (const raw of [
    null,
    "",
    "not-json",
    "null",
    "{}",
    "[]",
    '[{"text":true}]',
    JSON.stringify([userMessage]),
    JSON.stringify([{ ...greeting[0], text: "changed" }]),
  ]) {
    assert.deepEqual(restoreMessages(raw, now), greeting);
  }
});

test("attachment metadata and non-data URLs are rejected", () => {
  assert.equal(
    isMessage({
      ...userMessage,
      attachment: { name: "x", size: 0, dataUrl: "javascript:alert(1)" },
    }),
    false,
  );
  assert.equal(
    isMessage({
      ...userMessage,
      attachment: {
        name: "x",
        size: 3 * 1024 * 1024,
        dataUrl: "data:text/plain;base64,WA==",
      },
    }),
    false,
  );
  assert.equal(
    isMessage({
      ...userMessage,
      attachment: {
        name: "x",
        size: 1,
        dataUrl: "data:text/plain;base64,WA==",
      },
    }),
    true,
  );
  assert.equal(isMessage({ ...userMessage, text: " " }), false);
  assert.equal(isMessage({ ...userMessage, sentAt: Infinity }), false);
  assert.equal(isMessage({ ...userMessage, sentAt: 9e15 }), false);
});

test("bounded history always retains the greeting and latest message", () => {
  let messages = greeting;
  for (let index = 0; index < MAX_MESSAGES + 15; index++) {
    messages = appendMessage(messages, { ...userMessage, id: String(index) });
  }
  assert.equal(messages.length, MAX_MESSAGES);
  assert.equal(messages[0].text, GREETING);
  assert.equal(messages.at(-1).id, String(MAX_MESSAGES + 14));
  assert.equal(messages[1].id, "16");
});

test("date labels handle today, yesterday, and older messages", () => {
  assert.equal(formatDay(now, now), "Сегодня");
  assert.equal(formatDay(now - 86400000, now), "Вчера");
  assert.equal(formatDay(now - 3 * 86400000, now), "7 июля");
});

test("duplicate message IDs and additional incoming messages cannot be restored", () => {
  assert.deepEqual(
    restoreMessages(
      JSON.stringify([...greeting, userMessage, userMessage]),
      now,
    ),
    greeting,
  );
  assert.deepEqual(
    restoreMessages(
      JSON.stringify([...greeting, { ...userMessage, outgoing: false }]),
      now,
    ),
    greeting,
  );
});
