import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { POSTS } from "@/content/posts";

const TITLE = "Blog IPTV 1 Tela — Guias, Comparativos e Dicas de Streaming 4K";
const DESCRIPTION =
  "Blog oficial IPTV 1 Tela: guias práticos sobre plano individual, uso alternado em aparelhos, velocidade de internet para 4K e ativação rápida.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Blog IPTV 1 Tela",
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
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Blog" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Blog IPTV 1 Tela"
          title={
            <>
              Guias editoriais sobre{" "}
              <span className="text-[#C25934]">IPTV 1 Tela</span>
            </>
          }
          description="Artigos práticos sobre conexão individual, economia na assinatura, performance 4K e configuração em Smart TV e celular."
        />

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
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
                <h2 className="mt-2 font-display text-lg font-bold leading-snug text-[#1B2620] group-hover:text-[#C25934] transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#5A655E] line-clamp-3">
                  {post.description}
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-[#EFECE6] pt-4 text-xs text-[#5A655E]">
                  <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                  <span aria-hidden="true">•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="size-3.5" aria-hidden="true" /> {post.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
