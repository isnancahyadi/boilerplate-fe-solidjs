import { MetaProvider } from "@solidjs/meta";
import { Route, Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { QueryClient, QueryClientProvider } from "@tanstack/solid-query";
import { lazy, Suspense } from "solid-js";
import { isServer } from "solid-js/web";

import "~/assets/styles/index.css";
import { BreadcrumbPageProvider } from "~/context/breadcrumb-page-context";
import { TranslationProvider } from "~/context/translation-context";

export default function App() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        enabled: !isServer,
        refetchOnWindowFocus: false,
        retry: false,
      },
    },
  });

  // Hoist di luar JSX agar Rollup bisa membuang import docs saat DEV=false (DCE statis)
  const DocsRoute = import.meta.env.DEV ? lazy(() => import("~/features/ui-docs/index")) : undefined;

  return (
    <Router
      root={(props) => (
        <MetaProvider>
          <QueryClientProvider client={queryClient}>
            <TranslationProvider>
              <BreadcrumbPageProvider>
                <Suspense>{props.children}</Suspense>
              </BreadcrumbPageProvider>
            </TranslationProvider>
          </QueryClientProvider>
        </MetaProvider>
      )}
    >
      <FileRoutes />
      {import.meta.env.DEV && DocsRoute && (
        <>
          <Route path="/docs/ui" component={DocsRoute} />
          <Route path="/docs/ui/:component" component={DocsRoute} />
        </>
      )}
    </Router>
  );
}
