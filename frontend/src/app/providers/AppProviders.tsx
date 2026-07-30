import {QueryClientProvider} from '@tanstack/react-query';
import {type ReactNode} from 'react';
import {Toaster} from 'sonner';
import {queryClient} from '../query/queryClient';
import {ThemeProvider} from '../theme/ThemeProvider';
import {AppErrorBoundary} from '../../shared/components/AppErrorBoundary';
import {GlobalExceptionHandler} from '../../shared/components/GlobalExceptionHandler';

export function AppProviders({children}: {children: ReactNode}) {
  return (
    <AppErrorBoundary>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <GlobalExceptionHandler/>
          {children}
          <Toaster richColors position="top-right"/>
        </QueryClientProvider>
      </ThemeProvider>
    </AppErrorBoundary>
  );
}
