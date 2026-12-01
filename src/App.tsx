import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ChatPage } from '@/pages/ChatPage';
import { MainPage } from '@/pages/MainPage';
import { PlaceholderPage } from '@/pages/PlaceholderPage';
import { SearchPage } from '@/pages/SearchPage';

/** 배포 경로(vite base)와 라우터 기준 경로를 맞춤: '/chat-web/' → '/chat-web' */
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

/** 라우트 — docs/rules/04-page-workflow.md §2 */
const router = createBrowserRouter(
  [
    {
      element: <AppShell />,
      children: [
        { path: '/', element: <MainPage /> },
        { path: '/search', element: <SearchPage /> },
        { path: '/documents/:id', element: <PlaceholderPage title="검색 결과 상세" /> },
        { path: '/graphs', element: <PlaceholderPage title="그래프 목록" /> },
        { path: '/graphs/:id', element: <PlaceholderPage title="그래프 상세" /> },
        { path: '/chat/:id', element: <ChatPage /> },
        { path: '/reports/new', element: <PlaceholderPage title="보고서 만들기" /> },
        { path: '/guide', element: <PlaceholderPage title="가이드" /> },
        { path: '/chats', element: <PlaceholderPage title="채팅 목록" /> },
        { path: '*', element: <PlaceholderPage title="페이지를 찾을 수 없습니다" /> },
      ],
    },
  ],
  { basename },
);

export function App() {
  return <RouterProvider router={router} />;
}
