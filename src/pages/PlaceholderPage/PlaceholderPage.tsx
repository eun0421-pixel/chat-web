import { useLocation } from 'react-router-dom';
import { cx } from '@/lib/cx';
import styles from './PlaceholderPage.module.css';

type PlaceholderPageProps = { title: string };

/** 아직 구현하지 않은 화면(검색·채팅·가이드·채팅 목록)의 임시 페이지 */
export function PlaceholderPage({ title }: PlaceholderPageProps) {
  const location = useLocation();
  const question = (location.state as { question?: string } | null)?.question;

  return (
    <div className={styles.page}>
      <h1 className="t-heading-h1">{title}</h1>
      <p className={cx('t-body-medium', styles.text)}>이 화면은 다음 단계에서 구현됩니다.</p>
      {question && <p className={cx('t-body-medium', styles.question)}>입력한 질문: {question}</p>}
    </div>
  );
}
