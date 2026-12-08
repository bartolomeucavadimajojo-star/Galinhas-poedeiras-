import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { EGG_MANUAL_OFFER } from "../lib/egg-manual-offer";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { scheduleMetaPixelInit } from "../lib/meta-pixel";

const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-forest">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A página que procura não existe ou foi movida. Volte à página inicial do manual.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-lg bg-forest px-5 py-2.5 text-sm font-semibold text-white"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Não foi possível carregar esta página
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ocorreu um erro inesperado. Tente actualizar a página ou regressar ao início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-lg bg-forest px-4 py-2 text-sm font-medium text-white"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-input bg-card px-4 py-2 text-sm font-medium text-foreground"
          >
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#123D2B" },
      { title: EGG_MANUAL_OFFER.seoTitle },
      { name: "description", content: EGG_MANUAL_OFFER.seoDescription },
      { property: "og:locale", content: "pt_MZ" },
      { property: "og:title", content: EGG_MANUAL_OFFER.seoTitle },
      { property: "og:description", content: EGG_MANUAL_OFFER.seoDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: EGG_MANUAL_OFFER.seoTitle },
      { name: "twitter:description", content: EGG_MANUAL_OFFER.seoDescription },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "dns-prefetch", href: "https://checkout.escalepay.com" },
      { rel: "dns-prefetch", href: "https://connect.facebook.net" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-MZ">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  useEffect(() => {
    // Em telemóveis de baixa RAM (<= 3 GB) ou redes 2G/3G/Save-Data, usa fontes do sistema
    // para poupar ~90 KB de dados móveis e evitar qualquer troca de fonte / CLS.
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
      deviceMemory?: number;
    };
    const effectiveType = nav.connection?.effectiveType;
    const isConstrainedDevice =
      Boolean(nav.connection?.saveData) ||
      effectiveType === "slow-2g" ||
      effectiveType === "2g" ||
      effectiveType === "3g" ||
      (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 3);

    if (!isConstrainedDevice && !document.getElementById("agro-webfonts")) {
      const link = document.createElement("link");
      link.id = "agro-webfonts";
      link.rel = "stylesheet";
      link.href = GOOGLE_FONTS_HREF;
      document.head.appendChild(link);
    }

    // Agenda Meta Pixel fora do caminho crítico de LCP/hidratação
    return scheduleMetaPixelInit(EGG_MANUAL_OFFER.metaPixelId);
  }, []);

  return <Outlet />;
}
