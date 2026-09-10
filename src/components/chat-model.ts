export type Message = {
  id: string;
  text: string;
  sentAt: number;
  outgoing: boolean;
  attachment?: { name: string; size: number; dataUrl: string };
};

export const STORAGE_KEY = "geto-dialog-v1";
export const MAX_MESSAGES = 200;
export const MAX_MESSAGE_LENGTH = 4000;
export const MAX_FILE_SIZE = 2 * 1024 * 1024;
export const GREETING = "Привет. Ты хотел что-то?";

export function initialMessages(now: number): Message[] {
  return [{ id: "greeting", text: GREETING, sentAt: now, outgoing: false }];
}

export function isMessage(value: unknown): value is Message {
  if (!value || typeof value !== "object") return false;
  const message = value as Partial<Message>;
  if (
    typeof message.id !== "string" ||
    typeof message.text !== "string" ||
    message.text.length > MAX_MESSAGE_LENGTH ||
    typeof message.sentAt !== "number" ||
    !Number.isFinite(message.sentAt) ||
    !Number.isFinite(new Date(message.sentAt).getTime()) ||
    message.sentAt < 0 ||
    typeof message.outgoing !== "boolean"
  )
    return false;
  if (message.attachment) {
    const file = message.attachment;
    return (
      typeof file.name === "string" &&
      file.name.length <= 255 &&
      typeof file.size === "number" &&
      file.size >= 0 &&
      file.size <= MAX_FILE_SIZE &&
      typeof file.dataUrl === "string" &&
      file.dataUrl.length <= MAX_FILE_SIZE * 1.4 + 256 &&
      /^data:[\w.+/-]*;base64,[A-Za-z0-9+/=]*$/.test(file.dataUrl)
    );
  }
  return message.text.trim().length > 0;
}

export function restoreMessages(raw: string | null, now: number): Message[] {
  if (!raw) return initialMessages(now);
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      !Array.isArray(parsed) ||
      parsed.length === 0 ||
      parsed.length > MAX_MESSAGES ||
      !parsed.every(isMessage) ||
      parsed[0].id !== "greeting" ||
      parsed[0].text !== GREETING ||
      parsed[0].outgoing ||
      parsed[0].attachment ||
      new Set(parsed.map((m) => m.id)).size !== parsed.length ||
      parsed.slice(1).some((m) => !m.outgoing)
    )
      return initialMessages(now);
    return parsed;
  } catch {
    return initialMessages(now);
  }
}

export function appendMessage(
  messages: Message[],
  message: Message,
): Message[] {
  const remaining = messages.slice(1).slice(-(MAX_MESSAGES - 2));
  return [messages[0], ...remaining, message];
}

export function formatTime(timestamp: number): string {
  return timestamp
    ? new Intl.DateTimeFormat("ru-RU", {
        hour: "2-digit",
        minute: "2-digit",
      }).format(timestamp)
    : "";
}

export function formatDay(timestamp: number, now: number): string {
  const date = new Date(timestamp);
  if (date.toDateString() === new Date(now).toDateString()) return "Сегодня";
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) return "Вчера";
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    ...(date.getFullYear() !== new Date(now).getFullYear()
      ? { year: "numeric" }
      : {}),
  }).format(date);
}
