import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 1000 * 60 * 30, // keep unused cache entries for 30 minutes
      retry: 1,
      refetchOnWindowFocus: true,
    },
  },
});
