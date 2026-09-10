"use client";

import Image from "next/image";
import { Fragment, useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { Crest, Icon } from "./icons";
import { ThresholdLink } from "./threshold-link";
import {
  appendMessage,
  formatDay,
  formatTime,
  initialMessages,
  MAX_FILE_SIZE,
  MAX_MESSAGE_LENGTH,
  restoreMessages,
  STORAGE_KEY,
} from "./chat-model";
import type { Message } from "./chat-model";

function Avatar() {
  return (
    <span className="avatar">
      <Image src="/art/geto.svg" alt="" width={115} height={137} unoptimized />
    </span>
  );
}

function Modal({
  children,
  title,
  onClose,
}: {
  children: ReactNode;
  title: string;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="info-dialog"
      aria-label={title}
      aria-describedby={id}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        )
          onClose();
      }}
    >
      <button
        type="button"
        className="icon-button"
        aria-label="Закрыть окно"
        onClick={onClose}
      >
        <Icon name="close" />
      </button>
      <div id={id}>{children}</div>
    </dialog>
  );
}

function Highlight({ text, query }: { text: string; query: string }) {
  const position = query
    ? text.toLocaleLowerCase("ru").indexOf(query.toLocaleLowerCase("ru"))
    : -1;
  if (position < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, position)}
      <mark>{text.slice(position, position + query.length)}</mark>
      {text.slice(position + query.length)}
    </>
  );
}

const emojis = [
  "🖤",
  "👁️",
  "🌑",
  "🔮",
  "🪷",
  "✨",
  "👋",
  "🤔",
  "😌",
  "🙂",
  "👍",
  "🙏",
  "🕯️",
  "⚡",
  "💭",
  "💜",
  "☕",
  "🌙",
];

export function Messenger({ invitation }: { invitation?: string }) {
  const [messages, setMessages] = useState<Message[]>(() => initialMessages(0));
  const messagesRef = useRef(messages);
  const [ready, setReady] = useState(false);
  const [draft, setDraft] = useState("");
  const [sidebarQuery, setSidebarQuery] = useState("");
  const [chatQuery, setChatQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menu, setMenu] = useState<"sidebar" | "chat" | null>(null);
  const [modal, setModal] = useState<"profile" | "clear" | null>(null);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [listVisible, setListVisible] = useState(false);
  const [toast, setToast] = useState("");
  const [attaching, setAttaching] = useState(false);
  const [now, setNow] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const readerRef = useRef<FileReader | null>(null);

  function notify(text: string) {
    setToast(text);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 4500);
  }

  function remember(next: Message[]) {
    messagesRef.current = next;
    setMessages(next);
    setNow(Date.now());
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      notify(
        "Не удалось сохранить историю. Новые сообщения останутся только до закрытия страницы.",
      );
    }
  }

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const timestamp = Date.now();
      let restored = initialMessages(timestamp);
      try {
        restored = restoreMessages(
          localStorage.getItem(STORAGE_KEY),
          timestamp,
        );
        localStorage.setItem(STORAGE_KEY, JSON.stringify(restored));
      } catch {
        setToast(
          "Хранилище браузера недоступно. Диалог не сохранится после закрытия страницы.",
        );
      }
      messagesRef.current = restored;
      setMessages(restored);
      setNow(timestamp);
      setReady(true);
    });
    return () => {
      cancelAnimationFrame(frame);
      if (toastTimer.current) clearTimeout(toastTimer.current);
      readerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "instant",
    });
  }, [messages, listVisible]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenu(null);
        setEmojiOpen(false);
        setSearchOpen(false);
        setChatQuery("");
      }
    }
    function onPointer(event: PointerEvent) {
      if (!(event.target instanceof Element)) return;
      if (!event.target.closest("[data-menu-region]")) setMenu(null);
      if (!event.target.closest("[data-emoji-region]")) setEmojiOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  function send(event?: FormEvent) {
    event?.preventDefault();
    const text = draft.trim();
    if (!ready || !text) return;
    const message: Message = {
      id: crypto.randomUUID(),
      text: text.slice(0, MAX_MESSAGE_LENGTH),
      sentAt: Date.now(),
      outgoing: true,
    };
    remember(appendMessage(messagesRef.current, message));
    setDraft("");
    setEmojiOpen(false);
    if (textareaRef.current) {
      textareaRef.current.style.height = "40px";
      textareaRef.current.focus();
    }
  }

  function resizeDraft(value: string) {
    setDraft(value);
    const input = textareaRef.current;
    if (input) {
      input.style.height = "40px";
      input.style.height = `${Math.min(input.scrollHeight, 130)}px`;
    }
  }

  async function attach(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (file.size > MAX_FILE_SIZE) {
      notify("Файл слишком большой. Максимальный размер — 2 МБ.");
      return;
    }
    setAttaching(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        readerRef.current = reader;
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
      });
      remember(
        appendMessage(messagesRef.current, {
          id: crypto.randomUUID(),
          text: "",
          outgoing: true,
          sentAt: Date.now(),
          attachment: {
            name: file.name.slice(0, 255),
            size: file.size,
            dataUrl,
          },
        }),
      );
    } catch {
      notify("Не удалось прочитать файл. Попробуй ещё раз.");
    } finally {
      setAttaching(false);
    }
  }

  const normalizedQuery = chatQuery.trim().toLocaleLowerCase("ru");
  const matches = normalizedQuery
    ? messages.filter((message) =>
        (message.text + " " + (message.attachment?.name ?? ""))
          .toLocaleLowerCase("ru")
          .includes(normalizedQuery),
      ).length
    : 0;
  const visibleMessages = normalizedQuery
    ? messages.filter((message) =>
        (message.text + " " + (message.attachment?.name ?? ""))
          .toLocaleLowerCase("ru")
          .includes(normalizedQuery),
      )
    : messages;
  const contactVisible = "гето".includes(
    sidebarQuery.trim().toLocaleLowerCase("ru"),
  );
  const last = messages[messages.length - 1];

  return (
    <main className={`chat-app ${listVisible ? "show-chat-list" : ""}`}>
      <aside className="chat-sidebar" aria-label="Список чатов">
        <div className="sidebar-toolbar">
          <div data-menu-region>
            <button
              className="icon-button"
              aria-label="Открыть меню"
              aria-expanded={menu === "sidebar"}
              onClick={() => setMenu(menu === "sidebar" ? null : "sidebar")}
            >
              <Icon name="menu" />
            </button>
            {menu === "sidebar" && (
              <div className="popup-menu sidebar-menu">
                <ThresholdLink href="/">
                  <Icon name="back" size={17} />
                  Вернуться в круг
                </ThresholdLink>
                <button
                  onClick={() => {
                    setModal("profile");
                    setMenu(null);
                  }}
                >
                  <Icon name="lock" size={17} />О диалоге
                </button>
              </div>
            )}
          </div>
          <label className="search-box">
            <Icon name="search" size={18} />
            <input
              aria-label="Поиск чатов"
              placeholder="Поиск"
              value={sidebarQuery}
              onChange={(event) => setSidebarQuery(event.target.value)}
            />
          </label>
        </div>
        {contactVisible ? (
          <button
            className="chat-contact"
            onClick={() => setListVisible(false)}
            aria-label="Открыть чат с Гето"
            aria-current="page"
          >
            <Avatar />
            <span className="contact-copy">
              <span className="contact-title">
                <strong>Гето</strong>
                <time>{formatTime(last.sentAt)}</time>
              </span>
              <span className="contact-preview">
                {last.outgoing ? "Вы: " : ""}
                {last.attachment?.name ?? last.text}
              </span>
            </span>
          </button>
        ) : (
          <p className="sidebar-empty">Чаты не найдены</p>
        )}
        <div className="sidebar-bottom">
          <ThresholdLink href="/">
            <Icon name="back" size={13} />
            ВНУТРЕННИЙ КРУГ
          </ThresholdLink>
          <Crest size={22} className="crest-mark" />
        </div>
      </aside>

      <section className="conversation" aria-label="Диалог с Гето">
        <header className="conversation-header">
          <button
            className="icon-button mobile-back"
            aria-label="Назад к списку чатов"
            onClick={() => setListVisible(true)}
          >
            <Icon name="back" />
          </button>
          <button
            className="contact-heading"
            onClick={() => setModal("profile")}
            aria-label="Информация о Гето"
          >
            <Avatar />
            <span>
              <strong>Гето</strong>
              <small>был недавно</small>
            </span>
          </button>
          <div className="chat-header-actions">
            <button
              className="icon-button"
              aria-label="Поиск в диалоге"
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen(!searchOpen);
                setChatQuery("");
              }}
            >
              <Icon name="search" />
            </button>
            <div data-menu-region>
              <button
                className="icon-button"
                aria-label="Действия с диалогом"
                aria-expanded={menu === "chat"}
                onClick={() => setMenu(menu === "chat" ? null : "chat")}
              >
                <Icon name="more" />
              </button>
              {menu === "chat" && (
                <div className="popup-menu">
                  <button
                    onClick={() => {
                      setModal("profile");
                      setMenu(null);
                    }}
                  >
                    Информация о собеседнике
                  </button>
                  <button
                    onClick={() => {
                      setModal("clear");
                      setMenu(null);
                    }}
                  >
                    Очистить историю
                  </button>
                  <ThresholdLink href="/">Вернуться в круг</ThresholdLink>
                </div>
              )}
            </div>
          </div>
        </header>
        {searchOpen && (
          <div className="chat-search">
            <label className="search-box">
              <Icon name="search" size={16} />
              <input
                aria-label="Найти сообщение"
                placeholder="Поиск в этом диалоге"
                autoFocus
                value={chatQuery}
                onChange={(event) => setChatQuery(event.target.value)}
              />
            </label>
            <span className="search-count" aria-live="polite">
              {normalizedQuery ? `Найдено: ${matches}` : ""}
            </span>
            <button
              className="icon-button"
              aria-label="Закрыть поиск"
              onClick={() => {
                setSearchOpen(false);
                setChatQuery("");
              }}
            >
              <Icon name="close" size={18} />
            </button>
          </div>
        )}

        <div className="message-scroll" ref={scrollRef}>
          <div
            className="message-history"
            role="log"
            aria-label="Сообщения"
            aria-live="polite"
            aria-relevant="additions"
          >
            {visibleMessages.map((message, index) => {
              const day = ready ? formatDay(message.sentAt, now) : "Сегодня";
              const previous = visibleMessages[index - 1];
              const showDate =
                !previous || formatDay(previous.sentAt, now) !== day;
              return (
                <Fragment key={message.id}>
                  {showDate && <div className="date-divider">{day}</div>}
                  <article
                    className={`message-bubble ${message.outgoing ? "outgoing" : "incoming"} ${message.attachment ? "attachment-message" : ""}`}
                    aria-label={
                      message.outgoing ? "Ваше сообщение" : "Сообщение Гето"
                    }
                  >
                    {message.attachment ? (
                      <a
                        className="attachment-link"
                        href={message.attachment.dataUrl}
                        download={message.attachment.name}
                      >
                        <Icon name="file" size={29} />
                        <span>
                          <strong>
                            <Highlight
                              text={message.attachment.name}
                              query={chatQuery.trim()}
                            />
                          </strong>
                          <small>
                            {Math.max(
                              1,
                              Math.round(message.attachment.size / 1024),
                            )}{" "}
                            КБ · Скачать
                          </small>
                        </span>
                      </a>
                    ) : (
                      <p>
                        <Highlight
                          text={message.text}
                          query={chatQuery.trim()}
                        />
                      </p>
                    )}
                    <div className="message-meta">
                      <time
                        dateTime={
                          message.sentAt
                            ? new Date(message.sentAt).toISOString()
                            : undefined
                        }
                      >
                        {formatTime(message.sentAt)}
                      </time>
                      {message.outgoing && (
                        <span title="Сохранено локально">
                          <Icon name="check" size={14} />
                        </span>
                      )}
                    </div>
                  </article>
                </Fragment>
              );
            })}
            {normalizedQuery && matches === 0 && (
              <p className="chat-search-empty">Ничего не найдено</p>
            )}
          </div>
        </div>

        <div className="composer-area">
          <div data-emoji-region>
            {emojiOpen && (
              <div className="emoji-picker" role="group" aria-label="Эмодзи">
                <p>Без лишних слов.</p>
                <div className="emoji-grid">
                  {emojis.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      aria-label={`Добавить ${emoji}`}
                      onClick={() => {
                        resizeDraft(
                          (draft + emoji).slice(0, MAX_MESSAGE_LENGTH),
                        );
                        textareaRef.current?.focus();
                      }}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <form className="composer" onSubmit={send}>
            <div className="composer-input">
              <span data-emoji-region>
                <button
                  className="icon-button"
                  type="button"
                  aria-label="Выбрать эмодзи"
                  aria-expanded={emojiOpen}
                  onClick={() => setEmojiOpen(!emojiOpen)}
                >
                  <Icon name="smile" size={23} />
                </button>
              </span>
              <textarea
                ref={textareaRef}
                aria-label="Сообщение"
                placeholder="Сообщение"
                rows={1}
                maxLength={MAX_MESSAGE_LENGTH}
                value={draft}
                onChange={(event) => resizeDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.shiftKey &&
                    !event.nativeEvent.isComposing
                  ) {
                    event.preventDefault();
                    send();
                  }
                }}
              />
              <button
                type="button"
                className="icon-button"
                aria-label="Прикрепить файл"
                disabled={!ready || attaching}
                onClick={() => fileRef.current?.click()}
              >
                <Icon name="clip" size={23} />
              </button>
              <input
                className="visually-hidden"
                tabIndex={-1}
                aria-label="Выбрать файл до 2 МБ"
                type="file"
                ref={fileRef}
                onChange={attach}
              />
            </div>
            <button
              className="send-button"
              type="submit"
              disabled={!ready || !draft.trim()}
              aria-label="Отправить сообщение"
            >
              <Icon name="send" size={23} />
            </button>
          </form>
          <button
            className="composer-notice"
            type="button"
            onClick={() => setModal("profile")}
          >
            <Icon name="lock" size={10} />
            Локальный диалог · только в этом браузере
          </button>
        </div>
        {toast && (
          <div
            className="chat-toast"
            role="status"
            onClick={() => setToast("")}
          >
            {toast}
          </div>
        )}
      </section>

      {modal === "profile" && (
        <Modal title="Информация о Гето" onClose={() => setModal(null)}>
          <Avatar />
          <h2>Гето</h2>
          <p className="profile-tag">Сугуру Гето · Внутренний круг</p>
          <div className="profile-details">
            <p>
              «Если ты здесь, значит, обычных ответов тебе уже недостаточно.»
            </p>
            {invitation && (
              <p className="selected-path">Твоё приглашение: {invitation}</p>
            )}
            <p className="local-info">
              Художественный локальный диалог. Сообщения и файлы сохраняются
              только в этом браузере, никуда не отправляются. Автоматических
              ответов нет. Статус и отметки в чате — часть интерфейса, а не
              реальное присутствие собеседника. Проект не связан с Telegram.
            </p>
          </div>
        </Modal>
      )}
      {modal === "clear" && (
        <Modal title="Очистить историю?" onClose={() => setModal(null)}>
          <div className="confirm-dialog">
            <h2>Очистить историю?</h2>
            <p>
              Твои сообщения и вложения будут удалены из этого браузера. Первое
              сообщение Гето останется.
            </p>
            <div className="dialog-actions">
              <button onClick={() => setModal(null)}>Отмена</button>
              <button
                onClick={() => {
                  remember(initialMessages(Date.now()));
                  setModal(null);
                  setChatQuery("");
                  setSearchOpen(false);
                }}
              >
                Очистить
              </button>
            </div>
          </div>
        </Modal>
      )}
    </main>
  );
}
