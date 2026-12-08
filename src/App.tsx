import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'motion/react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Layout } from '@/components/Layout/Layout';
import { useTheme } from '@/hooks/theme';
import { useSiteData } from '@/hooks/useSiteData';
import { SiteDataContext } from '@/hooks/useSiteDataContext';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { ProjectsPage } from '@/pages/ProjectsPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function AppShell() {
  const site = useSiteData();

  return (
    <SiteDataContext.Provider value={site}>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projets" element={<ProjectsPage />} />
          <Route path="/projets/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </SiteDataContext.Provider>
  );
}

export default function App() {
  const { theme } = useTheme();

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
        <Toaster
          theme={theme}
          richColors
          position="bottom-right"
          toastOptions={{
            style: {
              background: theme === 'dark' ? '#111315' : '#ffffff',
              border:
                theme === 'dark'
                  ? '1px solid rgba(74, 222, 128, 0.25)'
                  : '1px solid rgba(5, 150, 105, 0.25)',
              color: theme === 'dark' ? '#eceae6' : '#0b1210',
            },
          }}
        />
      </MotionConfig>
    </QueryClientProvider>
  );
}
