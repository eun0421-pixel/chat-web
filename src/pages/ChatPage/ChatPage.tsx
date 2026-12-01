import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { AiMessage, TypingIndicator } from '@/components/chat/AiMessage';
import { ReportAnswer, type ReportAction } from '@/components/chat/ReportAnswer';
import { UserMessage } from '@/components/chat/UserMessage';
import { Composer, type ComposerHandle, type ComposerSubmit } from '@/components/composer/Composer';
import { Disclaimer } from '@/components/layout/Disclaimer';
import { COMPOSER_MAX_LENGTH, DISCLAIMER_TEXT, SCOPE_OPTIONS } from '@/data/app';
import { CHAT_COPY, DEMO_QUESTION } from '@/data/chat.mock';
import { cx } from '@/lib/cx';
import { askAssistant } from '@/services/chatService';
import type { ChatMessage, ReportChart } from '@/types/chat';
import styles from './ChatPage.module.css';

let seq = 0;
const nextId = () => `m${Date.now().toString(36)}${++seq}`;

/*
 * 대화 보존 — 히스토리 항목(location.key)별로 sessionStorage 에 저장.
 * 보고서 화면 등에서 뒤로 오거나 새로고침해도 이어진다. (검증 C-F 수정)
 */
const STORE_PREFIX = 'chat-web:conv:';
function loadConversation(key: string): ChatMessage[] | null {
  try {
    const raw = sessionStorage.getItem(STORE_PREFIX + key);
    return raw ? (JSON.parse(raw) as ChatMessage[]) : null;
  } catch {
    return null;
  }
}
function saveConversation(key: string, messages: ChatMessage[]) {
  try {
    // 작성 중 표시는 저장하지 않음 (복원 시 멈춘 표시 방지)
    const done = messages.filter((m) => !(m.role === 'assistant' && m.kind === 'typing'));
    sessionStorage.setItem(STORE_PREFIX + key, JSON.stringify(done));
  } catch {
    /* 저장 불가 환경은 무시 */
  }
}

/** Figma: light/Chat/월별 크레딧 사용량 보고서 요청 (22:865) — 채택안 기본 그리드 */
export function ChatPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const composerRef = useRef<ComposerHandle>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const startedFor = useRef<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [text, setText] = useState('');
  const [scope, setScope] = useState(
    (location.state as { scope?: string } | null)?.scope ?? SCOPE_OPTIONS[0].value,
  );
  const pending = messages.some((m) => m.role === 'assistant' && m.kind === 'typing');

  /** 질문 추가 → 작성 중 표시 → 목업 답변으로 교체 */
  const send = useCallback(async (question: string) => {
    const typingId = nextId();
    setMessages((prev) => [
      ...prev,
      { id: nextId(), role: 'user', text: question },
      { id: typingId, role: 'assistant', kind: 'typing' },
    ]);
    const reply = await askAssistant(question);
    setMessages((prev) =>
      prev.map((m) =>
        m.id === typingId ? { id: typingId, role: 'assistant', kind: 'report', ...reply } : m,
      ),
    );
  }, []);

  // 메인에서 넘어온 첫 질문 (StrictMode 이중 실행 방지: location.key 기준 1회)
  useEffect(() => {
    if (startedFor.current === location.key) return;
    startedFor.current = location.key;
    const saved = loadConversation(location.key);
    if (saved && saved.length > 0) {
      setMessages(saved);
      return;
    }
    const initial =
      (location.state as { question?: string } | null)?.question ??
      (id === 'demo' ? DEMO_QUESTION : undefined);
    setMessages([]);
    if (initial) void send(initial);
  }, [id, location.key, location.state, send]);

  // 대화가 바뀔 때마다 저장
  useEffect(() => {
    if (startedFor.current === location.key && messages.length > 0) {
      saveConversation(location.key, messages);
    }
  }, [messages, location.key]);

  // 새 메시지가 생기면 맨 아래로
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const onSubmit = ({ text: question }: ComposerSubmit) => {
    setText('');
    void send(question);
  };

  const onAction = (action: ReportAction, charts: ReportChart[]) => {
    if (action === 'create') {
      navigate('/reports/new', { state: { order: charts.map((c) => c.title) } });
    } else if (action === 'reorder') {
      setText(CHAT_COPY.reorderPrompt);
      composerRef.current?.focus();
    } else {
      void send(CHAT_COPY.suggestPrompt);
    }
  };

  return (
    <div className={styles.page}>
      <div ref={listRef} className={styles.scroll}>
        <section className={styles.messages} aria-label="대화" aria-live="polite">
          {messages.length === 0 && (
            <p className={cx('t-body-medium', styles.empty)}>{CHAT_COPY.empty}</p>
          )}
          {messages.map((m) =>
            m.role === 'user' ? (
              <UserMessage key={m.id} text={m.text} />
            ) : m.kind === 'typing' ? (
              <AiMessage key={m.id} busy>
                <TypingIndicator label={CHAT_COPY.typing} />
              </AiMessage>
            ) : (
              <AiMessage key={m.id}>
                <ReportAnswer
                  intro={m.intro}
                  charts={m.charts}
                  actionLabels={CHAT_COPY.actions}
                  onAction={onAction}
                  disabled={pending}
                />
              </AiMessage>
            ),
          )}
        </section>
      </div>

      <div className={styles.footer}>
        <Composer
          ref={composerRef}
          value={text}
          onChange={setText}
          onSubmit={onSubmit}
          scope={scope}
          onScopeChange={setScope}
          scopeOptions={SCOPE_OPTIONS}
          placeholder={CHAT_COPY.placeholder}
          maxLength={COMPOSER_MAX_LENGTH}
          disabled={pending}
        />
        <Disclaimer text={DISCLAIMER_TEXT} />
      </div>
    </div>
  );
}
