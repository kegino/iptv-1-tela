import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AttendantSync } from "@/components/AttendantSync";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { WHATSAPP_PHONE } from "@/lib/whatsapp";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#F8F5F0] px-4 pt-24">
      <div className="max-w-md rounded-2xl border border-[#E7E0D6] bg-white p-8 text-center shadow-[0_12px_32px_-12px_rgba(27,38,32,0.08)]">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C25934]">Erro 404</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#1B2620]">
          Página não encontrada
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#5A655E]">
          O endereço que você procurou não está disponível. Volte à página inicial do IPTV 1 Tela para conferir planos e teste grátis.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-[#C25934] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#AD4D2B]"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#F8F5F0] px-4 pt-24">
      <div className="max-w-md rounded-2xl border border-[#E7E0D6] bg-white p-8 text-center shadow-[0_12px_32px_-12px_rgba(27,38,32,0.08)]">
        <h1 className="font-display text-2xl font-bold text-[#1B2620]">
          Esta página não carregou
        </h1>
        <p className="mt-2 text-sm text-[#5A655E]">
          Algo saiu do esperado. Tente recarregar ou volte para a página inicial do IPTV 1 Tela.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-[#C25934] px-5 py-2 text-sm font-semibold text-white hover:bg-[#AD4D2B]"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="rounded-full border border-[#E7E0D6] bg-[#F8F5F0] px-5 py-2 text-sm font-semibold text-[#1B2620] hover:bg-[#EFECE6]"
          >
            Ir para o início
          </a>
        </div>
      </div>
    </div>
  );
}

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon-512x512.png`,
  sameAs: [] as string[],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: `+${WHATSAPP_PHONE}`,
      contactType: "customer support",
      areaServed: "BR",
      availableLanguage: ["Portuguese"],
    },
  ],
};

const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "pt-BR",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/blog?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "IPTV 1 Tela — Conexão Individual Dedicada em 4K a partir de R$35",
  description:
    "IPTV 1 Tela: plano individual com 100% da banda dedicada, 35.000+ canais, filmes, séries e futebol em 4K sem travar. Teste grátis pelo WhatsApp e assine a partir de R$35.",
  url: `${SITE_URL}/`,
  inLanguage: "pt-BR",
  about: {
    "@type": "Thing",
    name: "IPTV 1 Tela",
    description:
      "Assinatura individual de IPTV 1 conexão dedicada com 35.000+ canais ao vivo, filmes, séries e esportes em 4K sem dividir banda.",
  },
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", "main p"],
  },
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#C25934" },
      { name: "author", content: "IPTV 1 Tela" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "alternate", type: "text/plain", title: "LLMs Context", href: "/llms.txt" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/webp", href: "/logo.webp" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "alternate", type: "application/rss+xml", title: "IPTV 1 Tela — Blog", href: "/rss.xml" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(webPageSchema) },
      { type: "application/ld+json", children: JSON.stringify(orgSchema) },
      { type: "application/ld+json", children: JSON.stringify(siteSchema) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        {/* IndexaBot Universal Tracking Tag */}
        <script src="https://indexabot.zipdigital.site/track.js" async />
        <HeadContent />
      </head>
      <body className="bg-[#F8F5F0] text-[#1B2620] antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-dvh flex-col bg-[#F8F5F0] text-[#1B2620]">
        <AttendantSync />
        <SiteHeader />
        <main id="main" className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
