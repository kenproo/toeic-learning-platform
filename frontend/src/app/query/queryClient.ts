import {QueryClient} from '@tanstack/react-query';

function shouldRetry(failureCount: number, error: unknown) {
  const status = (error as {response?: {status?: number}})?.response?.status;
  return failureCount < 2 && (!status || status >= 500);
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: shouldRetry,
      refetchOnWindowFocus: false,
      staleTime: 60_000,
    },
    mutations: {
      retry: false,
    },
  },
});
