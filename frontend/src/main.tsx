import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {Toaster} from 'sonner';
import '@fontsource-variable/manrope/wght.css';
import {AppRouter} from './app/router/AppRouter';
import {ScrollToTop} from './shared/components/ScrollToTop';
import {AppErrorBoundary} from './shared/components/AppErrorBoundary';
import {GlobalExceptionHandler} from './shared/components/GlobalExceptionHandler';
import {ThemeProvider} from './app/theme/ThemeProvider';
import {GroupChat} from './shared/components/GroupChat';
import './styles.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        const status = (error as {response?: {status?: number}})?.response?.status;
        return failureCount < 2 && (!status || status >= 500);
      },
      refetchOnWindowFocus: false,
      staleTime: 60_000,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppErrorBoundary>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <GlobalExceptionHandler/>
          <AppRouter/>
          <GroupChat/>
          <ScrollToTop/>
          <Toaster richColors position="top-right"/>
        </QueryClientProvider>
      </ThemeProvider>
    </AppErrorBoundary>
  </StrictMode>,
);
