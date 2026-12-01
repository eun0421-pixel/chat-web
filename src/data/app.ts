import { BookOpen, Search } from 'lucide-react';
import { MessageSquare } from '@/components/ui/Icon';
import type { SidebarNavItem } from '@/components/layout/Sidebar';
import type { MenuItem } from '@/components/ui/Menu';

/** 사이드바 네비게이션 (Figma 13:786: 가이드 · 채팅 목록 · 검색) */
export const NAV_ITEMS: SidebarNavItem[] = [
  { to: '/guide', label: '가이드', icon: BookOpen },
  { to: '/chats', label: '채팅 목록', icon: MessageSquare },
  { to: '/search', label: '검색', icon: Search },
];

export const ENGINE_LABEL = {
  connected: '분석 엔진 연결됨',
  disconnected: '분석 엔진 연결 끊김',
  reconnecting: '분석 엔진 재연결 중…',
  /** 끊김 상태 버튼의 접근성 이름·툴팁 (D-2) */
  reconnectAction: '눌러서 다시 연결',
} as const;

export const DISCLAIMER_TEXT = 'AI가 부정확한 정보를 제공할 수 있습니다.';

/** 질문 범위 (Figma Menu/List 13:790) */
export const SCOPE_OPTIONS: MenuItem[] = [
  { value: 'all', label: '전체 도메인' },
  { value: 'equipment', label: '설비 데이터' },
  { value: 'material', label: '자재 데이터' },
];

export const COMPOSER_MAX_LENGTH = 1000;
