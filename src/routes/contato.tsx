import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato IPTV 1 Tela — Atendimento Humano pelo WhatsApp";
const DESCRIPTION =
  "Fale com a equipe IPTV 1 Tela pelo WhatsApp todos os dias para teste grátis, assinatura individual, renovação e suporte técnico em Smart TV e celular.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "IPTV 1 Tela",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Atendimento Direto"
          title={
            <>
              Fale com a equipe{" "}
              <span className="text-[#C25934]">IPTV 1 Tela</span>
            </>
          }
          description="Atendimento humano todos os dias no WhatsApp, sem filas intermináveis. Escolha o assunto abaixo para iniciar sua conversa."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Assinatura e Teste Grátis",
              d: "Quer experimentar o plano individual antes de pagar ou contratar agora? Liberamos seu acesso em minutos.",
              k: "Teste e Assinatura IPTV 1 Tela",
            },
            {
              icon: Clock,
              t: "Renovação de Plano",
              d: "Chegando perto do vencimento? Renove seu IPTV 1 Tela mantendo todos os seus favoritos e configurações.",
              k: "Renovação IPTV 1 Tela",
            },
            {
              icon: Shield,
              t: "Suporte Técnico",
              d: "Precisa configurar Smart TV, TV Box, Fire Stick ou celular? Nosso time orienta passo a passo.",
              k: "Suporte Técnico IPTV 1 Tela",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article
              key={t}
              className="flex flex-col rounded-2xl border border-[#E7E0D6] border-t-2 border-t-[#C25934] bg-white p-7 shadow-[0_12px_32px_-12px_rgba(27,38,32,0.08)]"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-[#3D6B59]/10 text-[#3D6B59]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#1B2620]">{t}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5A655E]">{d}</p>
              <div className="mt-6">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-[#E7E0D6] bg-[#EFECE6] p-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#3D6B59]">
            Atendimento humano • Todos os dias
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-[#1B2620] sm:text-3xl">
            WhatsApp Oficial: {WHATSAPP_DISPLAY}
          </p>
          <p className="mt-2 text-sm text-[#5A655E]">
            Resposta rápida para dúvidas, ativações e suporte em todo o Brasil.
          </p>
        </div>
      </section>
    </div>
  );
}
