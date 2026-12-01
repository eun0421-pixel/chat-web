import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Composer, type ComposerHandle, type ComposerSubmit } from '@/components/composer/Composer';
import { CardGrid } from '@/components/layout/CardGrid';
import { Disclaimer } from '@/components/layout/Disclaimer';
import { PageHeading } from '@/components/layout/PageHeading';
import { Button } from '@/components/ui/Button';
import { Icon, RefreshCw } from '@/components/ui/Icon';
import { PromptCard } from '@/components/ui/PromptCard';
import { COMPOSER_MAX_LENGTH, DISCLAIMER_TEXT, SCOPE_OPTIONS } from '@/data/app';
import { CURRENT_USER, MAIN_COPY, SUGGESTED_PROMPTS } from '@/data/main.mock';
import styles from './MainPage.module.css';

const CARDS_PER_PAGE = 4;

/** Figma: light/AImain (13:539) */
export function MainPage() {
  const navigate = useNavigate();
  const composerRef = useRef<ComposerHandle>(null);
  const [text, setText] = useState('');
  const [scope, setScope] = useState(SCOPE_OPTIONS[0].value);
  const [page, setPage] = useState(0);

  const pageCount = Math.ceil(SUGGESTED_PROMPTS.length / CARDS_PER_PAGE);
  const prompts = SUGGESTED_PROMPTS.slice(page * CARDS_PER_PAGE, (page + 1) * CARDS_PER_PAGE);

  const fillPrompt = (prompt: string) => {
    setText(prompt);
    composerRef.current?.focus();
  };

  const onSubmit = ({ text: question, scope: selectedScope, files }: ComposerSubmit) => {
    // 채팅 화면은 다음 단계에서 구현 — 질문을 state 로 전달
    navigate('/chat/new', {
      state: { question, scope: selectedScope, fileNames: files.map((f) => f.name) },
    });
  };

  return (
    <div className={styles.page}>
      <section className={styles.content} aria-labelledby="main-heading">
        <div id="main-heading">
          <PageHeading
            greeting={MAIN_COPY.greeting}
            name={CURRENT_USER.displayName}
            title={MAIN_COPY.title}
            subtitle={MAIN_COPY.subtitle}
          />
        </div>

        <CardGrid aria-label="추천 질문" className={styles.cards}>
          {prompts.map((p) => (
            <PromptCard key={p.id} text={p.text} icon={p.icon} onSelect={fillPrompt} />
          ))}
        </CardGrid>

        <div className={styles.refresh}>
          <Button
            variant="ghost"
            size="sm"
            icon={<Icon icon={RefreshCw} />}
            onClick={() => setPage((v) => (v + 1) % pageCount)}
          >
            {MAIN_COPY.refresh}
          </Button>
        </div>

        <div className={styles.input}>
          <Composer
            ref={composerRef}
            value={text}
            onChange={setText}
            onSubmit={onSubmit}
            scope={scope}
            onScopeChange={setScope}
            scopeOptions={SCOPE_OPTIONS}
            placeholder={MAIN_COPY.placeholder}
            maxLength={COMPOSER_MAX_LENGTH}
          />
        </div>
      </section>

      <Disclaimer text={DISCLAIMER_TEXT} className={styles.disclaimer} />
    </div>
  );
}
