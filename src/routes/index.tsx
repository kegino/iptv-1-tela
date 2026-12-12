import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Zap,
  Tv,
  Film,
  Trophy,
  Wallet,
  Headphones,
  ArrowRight,
  Clock,
  Sparkles,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "IPTV 1 Tela — Plano Individual 4K com 35.000+ Canais a partir de R$35";
const DESCRIPTION =
  "IPTV 1 Tela com conexão individual dedicada sem dividir banda: 35.000+ canais, filmes, séries e futebol em 4K sem travar. Teste grátis pelo WhatsApp e assine a partir de R$35.";

const BENEFITS = [
  {
    icon: Zap,
    title: "Banda 100% dedicada à sua tela",
    desc: "Sem disputar internet com outros acessos simultâneos. Servidores H265 com CDN brasileira mantêm o 4K fluido em qualquer horário.",
  },
  {
    icon: Wallet,
    title: "Preço justo para uso individual",
    desc: "Por que pagar por pontos extras que ficam parados? Comece por R$35/mês ou economize ainda mais no plano anual de R$280.",
  },
  {
    icon: Tv,
    title: "35.000+ canais ao vivo",
    desc: "Grade nacional e internacional completa em 4K, Full HD, HD e SD, atualizada diariamente sem custos adicionais.",
  },
  {
    icon: Film,
    title: "Filmes, séries e lançamentos",
    desc: "Biblioteca sob demanda com títulos dublados e legendados, infantis e categoria Adulto (+18) com proteção opcional por senha.",
  },
  {
    icon: Trophy,
    title: "Futebol e esportes sem travar",
    desc: "Brasileirão, Libertadores, Champions League, UFC, F1 e canais pay-per-view prontos para os jogos de maior audiência.",
  },
  {
    icon: Headphones,
    title: "Atendimento humano todos os dias",
    desc: "Suporte direto pelo WhatsApp para configurar M3U, MAG, HLS, MPEGTS ou RTMP na sua Smart TV, TV Box ou celular.",
  },
];

const STEPS = [
  {
    n: "1",
    title: "Peça o teste ou escolha o plano",
    desc: "Experimente gratuitamente pelo WhatsApp ou selecione entre Mensal R$35, Trimestral R$90, Semestral R$170 ou Anual R$280.",
  },
  {
    n: "2",
    title: "Receba seu acesso individual",
    desc: "Em menos de 5 minutos enviamos suas credenciais exclusivas e indicamos o aplicativo ideal para sua TV ou celular.",
  },
  {
    n: "3",
    title: "Assista em 4K com total fluidez",
    desc: "Carregue sua lista IPTV 1 acesso dedicado e aproveite 35.000+ canais, filmes, séries e esportes sem travamentos.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "IPTV 1 Tela — Conexão Individual Dedicada 4K",
          category: "Streaming IPTV",
          brand: { "@type": "Brand", name: "IPTV 1 Tela" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "7920",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `IPTV 1 Tela ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Artigos e guias sobre IPTV 1 Tela",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* Minimalist Top-Hairline Editorial Benefits Grid */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Por que IPTV 1 Tela"
            title={
              <>
                Feito para quem quer <span className="text-[#C25934]">estabilidade real</span> sem pagar por telas ociosas
              </>
            }
            description="O plano IPTV individual reúne catálogo completo, compressão H265 e suporte humano em uma assinatura enxuta e transparente."
          />

          <div className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="group border-t-2 border-[#C25934] bg-white/70 px-1 pt-6 pb-2 transition-colors"
              >
                <div className="inline-flex size-10 items-center justify-center rounded-xl bg-[#3D6B59]/10 text-[#3D6B59]">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#1B2620]">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A655E]">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Section on Warm Stone Band */}
      <section id="planos" className="editorial-stone-band py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos IPTV 1 Tela"
            title="Planos transparentes para uma conexão dedicada"
            description="Todos os planos liberam exatamente os mesmos 35.000+ canais, filmes, séries e qualidade 4K. Escolha o período que melhor combina com sua rotina."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/planos"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C25934] hover:underline"
            >
              Comparar detalhes dos planos IPTV 1 Tela{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Calm 3-Step Horizontal Numbered Guide */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Como funciona"
            title="Ative seu IPTV 1 Tela em 3 passos simples"
            description="Sem burocracia, sem aparelho alugado e com acompanhamento humano do início ao fim."
          />

          <div className="relative mt-16 grid gap-8 md:grid-cols-3">
            {/* Subtle horizontal editorial connector on desktop */}
            <div
              className="pointer-events-none hidden md:block absolute top-6 left-[16%] right-[16%] h-px bg-[#E7E0D6]"
              aria-hidden="true"
            />
            {STEPS.map((step) => (
              <div
                key={step.n}
                className="relative flex flex-col items-start rounded-2xl border border-[#E7E0D6] bg-white p-7 shadow-[0_12px_32px_-12px_rgba(27,38,32,0.06)]"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-[#3D6B59] font-display text-lg font-bold text-white shadow-sm">
                  {step.n}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-[#1B2620]">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A655E]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Forest-Sage High-Contrast CTA Banner */}
      <section className="py-6 sm:py-12">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] bg-[#1B2620] px-7 py-14 text-center text-[#F8F5F0] shadow-[0_24px_48px_-16px_rgba(27,38,32,0.28)] sm:px-14 sm:py-20">
            <div
              className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#3D6B59]/30 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-[#C25934]/25 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F8F5F0]/20 bg-[#F8F5F0]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F5F0]">
                <Sparkles className="size-3.5 text-[#E88C6B]" aria-hidden="true" />
                Teste gratuito liberado agora
              </span>

              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#F8F5F0] sm:text-5xl">
                Experimente o IPTV 1 Tela na sua TV antes de assinar
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#F8F5F0]/80 sm:text-lg">
                Solicite seu teste grátis pelo WhatsApp sem cartão de crédito e comprove a estabilidade do acesso individual em 4K.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton
                  keyword="Teste Grátis IPTV 1 Tela"
                  label="Fazer Teste Grátis"
                  variant="whatsapp"
                  size="lg"
                />
                <WhatsAppButton
                  href={CHECKOUT_URL}
                  keyword="Assinatura IPTV 1 Tela"
                  label="Assinar Agora"
                  variant="primary"
                  size="lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Blog Highlights */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Guia Editorial"
              title="Artigos práticos sobre IPTV 1 Tela"
              description="Dicas reais de instalação, velocidade de internet e escolha do plano certo."
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C25934] hover:underline"
            >
              Ver todos os artigos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E0D6] bg-white shadow-[0_12px_32px_-12px_rgba(27,38,32,0.08)] transition-all hover:-translate-y-1 hover:border-[#C25934]/40"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#EFECE6]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.imageTitle}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#3D6B59]">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#1B2620] group-hover:text-[#C25934] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5A655E] line-clamp-2">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-[#5A655E]">
                    <Clock className="size-3.5" aria-hidden="true" />
                    <span>{post.readTime} de leitura</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Light-mode Editorial FAQ Accordion */}
      <section className="editorial-stone-band py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Perguntas frequentes"
            title="Tudo o que você precisa saber sobre IPTV 1 Tela"
            description="Respostas diretas sobre acesso individual, uso alternado em aparelhos, internet recomendada e pagamento."
          />

          <div className="mt-14">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-[#5A655E]">
              Ficou alguma dúvida específica?{" "}
              <Link to="/faq" className="font-semibold text-[#C25934] hover:underline">
                Ver todas as perguntas
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-[#3D6B59] hover:underline">
                falar com o suporte
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
