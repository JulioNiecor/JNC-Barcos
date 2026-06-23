import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useMatches,
} from "@tanstack/react-router";
import { useEffect } from "react";

import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { LanguageProvider } from "@/i18n";
import { IntroLoader } from "@/components/site/IntroLoader";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-sand px-6 text-center">
      <div className="max-w-md">
        <div className="eyebrow">404 — Fuera de rumbo</div>
        <h1 className="display-lg mt-6">Esta página no está en la carta de navegación.</h1>
        <p className="mt-4 text-sm text-ink-muted">
          Quizá levó anclas. Vuelve al puerto base y prueba desde allí.
        </p>
        <Link
          to="/"
          className="mt-10 inline-block border-b border-navy pb-1 eyebrow tracking-[0.3em]"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-sand px-6 text-center">
      <div className="max-w-md">
        <div className="eyebrow">Algo no ha cargado</div>
        <h1 className="display-md mt-4">Tormenta breve</h1>
        <p className="mt-3 text-sm text-ink-muted">
          Vuelve a intentarlo o regresa a la página principal.
        </p>
        <div className="mt-8 flex justify-center gap-6">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="border-b border-navy pb-1 eyebrow tracking-[0.3em]"
          >
            Reintentar
          </button>
          <a href="/" className="border-b border-navy pb-1 eyebrow tracking-[0.3em]">
            Ir al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function DynamicSEO() {
  const matches = useMatches();

  useEffect(() => {
    if (!matches || matches.length === 0) return;

    const allMeta = matches.flatMap((m) => m?.meta || []);

    const titleMeta = [...allMeta].reverse().find((m) => m?.title);
    if (titleMeta && titleMeta.title) {
      document.title = titleMeta.title;
    }

    const descMeta = [...allMeta].reverse().find((m) => m?.name === "description");
    if (descMeta && descMeta.content) {
      let metaTag = document.querySelector('meta[name="description"]');
      if (!metaTag) {
        metaTag = document.createElement("meta");
        metaTag.setAttribute("name", "description");
        document.head.appendChild(metaTag);
      }
      metaTag.setAttribute("content", descMeta.content as string);
    }
  }, [matches]);

  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <DynamicSEO />
        <IntroLoader />
        <SiteHeader />
        <main className="pt-0">
          <Outlet />
        </main>
        <SiteFooter />
      </LanguageProvider>
    </QueryClientProvider>
  );
}
