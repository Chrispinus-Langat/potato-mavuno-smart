import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink, TRPCClientError } from "@trpc/client";
import superjson from "superjson";

import { trpc } from "@/lib/trpc";
import { UNAUTHED_ERR_MSG } from "@shared/const";
import App from "./App";
import { startLogin } from "./const";
import "./index.css";

const isUnauthorizedError = (error: unknown): boolean => {
  if (!(error instanceof TRPCClientError)) return false;
  return (
    error.data?.code === "UNAUTHORIZED" || error.message === UNAUTHED_ERR_MSG
  );
};

let isRedirecting = false;
const redirectToLoginIfUnauthorized = (error: unknown) => {
  if (typeof window === "undefined" || isRedirecting) return;
  if (!isUnauthorizedError(error)) return;
  isRedirecting = true;
  startLogin();
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) =>
        !isUnauthorizedError(error) && failureCount < 2,
      refetchOnWindowFocus: false,
    },
  },
});

queryClient.getQueryCache().subscribe(event => {
  if (event.type === "updated" && event.action.type === "error") {
    const error = event.query.state.error;
    console.error("[API Query Error]", error);
    redirectToLoginIfUnauthorized(error);
  }
});

queryClient.getMutationCache().subscribe(event => {
  if (event.type === "updated" && event.action.type === "error") {
    const error = event.mutation.state.error;
    console.error("[API Mutation Error]", error);
    redirectToLoginIfUnauthorized(error);
  }
});

const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: "/api/trpc",
      transformer: superjson, // v11. For v10, move this to createClient({ transformer, links })
      fetch(input, init) {
        return globalThis.fetch(input, { ...init, credentials: "include" });
      },
    }),
  ],
});

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("Root element #root not found");

createRoot(rootEl).render(
  <StrictMode>
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </trpc.Provider>
  </StrictMode>
);