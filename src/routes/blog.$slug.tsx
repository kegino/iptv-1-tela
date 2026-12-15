import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, ArrowLeft } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { getPost, POSTS } from "@/content/posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Artigo não encontrado — IPTV 1 Tela" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const path = `/blog/${params.slug}`;
    return {
      ...pageMeta({
        title: `${loaderData.title} — Blog IPTV 1 Tela`,
        description: loaderData.description,
        path,
        image: loaderData.image,
        ogType: "article",
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: loaderData.title,
            description: loaderData.description,
            image: loaderData.image.startsWith("http")
              ? loaderData.image
              : `${SITE_URL}${loaderData.image}`,
            datePublished: loaderData.date,
            dateModified: loaderData.date,
            author: { "@type": "Organization", name: loaderData.author, url: SITE_URL },
            publisher: {
              "@type": "Organization",
              name: "IPTV 1 Tela",
              logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon-512x512.png` },
            },
            mainEntityOfPage: `${SITE_URL}${path}`,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
              { "@type": "ListItem", position: 3, name: loaderData.title, item: `${SITE_URL}${path}` },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: loaderData.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: PostNotFound,
});

function PostNotFound() {
  return (
    <div className="pt-28 container-page py-20 text-center">
      <h1 className="font-display text-4xl font-bold text-[#1B2620]">Artigo não encontrado</h1>
      <p className="mt-3 text-[#5A655E]">Continue explorando os guias oficiais do IPTV 1 Tela.</p>
      <Link
        to="/blog"
        className="mt-6 inline-flex items-center gap-2 font-semibold text-[#C25934] hover:underline"
      >
        <ArrowLeft className="size-4" /> Voltar ao blog
      </Link>
    </div>
  );
}

function PostPage() {
  const post = Route.useLoaderData();
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb
          items={[
            { label: "Início", to: "/" },
            { label: "Blog", to: "/blog" },
            { label: post.title },
          ]}
        />
      </div>

      <header className="container-page">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-[#3D6B59]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#3D6B59]">
            {post.category}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#1B2620] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#5A655E]">{post.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3 border-y border-[#E7E0D6] py-3.5 text-sm text-[#5A655E]">
            <span className="font-medium text-[#1B2620]">{post.author}</span>
            <span aria-hidden="true">•</span>
            <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
            <span aria-hidden="true">•</span>
            <span className="flex items-center gap-1">
              <Clock className="size-3.5" aria-hidden="true" /> {post.readTime} de leitura
            </span>
          </div>
        </div>
      </header>

      <figure className="container-page mt-10">
        <div className="mx-auto max-w-4xl aspect-[16/9] overflow-hidden rounded-[1.5rem] border border-[#E7E0D6] bg-[#EFECE6] shadow-[0_18px_36px_-16px_rgba(27,38,32,0.12)]">
          <img
            src={post.image}
            alt={post.imageAlt}
            title={post.imageTitle}
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      <div className="container-page mt-10 pb-16">
        <div className="mx-auto max-w-3xl space-y-6 text-base leading-8 text-[#1B2620]/90 sm:text-lg">
          {post.body.map((paragraph: string, i: number) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-3xl rounded-3xl bg-[#1B2620] p-8 text-center text-[#F8F5F0] sm:p-10">
          <h2 className="font-display text-2xl font-bold text-[#F8F5F0] sm:text-3xl">
            Pronto para testar o IPTV 1 Tela na sua TV?
          </h2>
          <p className="mt-2.5 text-[#F8F5F0]/80">
            Teste grátis pelo WhatsApp sem cartão de crédito ou assine a partir de R$35/mês com liberação em minutos.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword={`Teste IPTV 1 Tela via ${post.slug}`}
              label="Fazer Teste Grátis"
              variant="whatsapp"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword={`Assinatura IPTV 1 Tela via ${post.slug}`}
              label="Assinar Agora"
              variant="primary"
            />
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-[#1B2620] sm:text-3xl">
            Perguntas frequentes deste guia
          </h2>
          <div className="mt-6">
            <FaqAccordion items={post.faq} />
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-5xl border-t border-[#E7E0D6] pt-14">
          <h2 className="font-display text-2xl font-bold text-[#1B2620] sm:text-3xl">
            Continue lendo
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group overflow-hidden rounded-2xl border border-[#E7E0D6] bg-white shadow-[0_12px_32px_-12px_rgba(27,38,32,0.08)] transition-all hover:-translate-y-1 hover:border-[#C25934]/40"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#EFECE6]">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    title={p.imageTitle}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#3D6B59]">
                    {p.category}
                  </span>
                  <h3 className="mt-1.5 font-display font-bold leading-snug text-[#1B2620] group-hover:text-[#C25934] transition-colors">
                    {p.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
