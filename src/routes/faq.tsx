import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FULL_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "FAQ IPTV 1 Tela — Dúvidas Frequentes sobre Plano Individual";
const DESCRIPTION =
  "Tire todas as suas dúvidas sobre o IPTV 1 Tela: acesso individual, uso alternado em aparelhos, internet para 4K, planos, pagamento, teste grátis e suporte.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FULL_FAQ.map((f) => ({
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
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
          ],
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="FAQ IPTV 1 Tela"
          title={
            <>
              Perguntas <span className="text-[#C25934]">frequentes</span>
            </>
          }
          description="Respostas transparentes sobre nossa assinatura individual, compatibilidade e ativação. Se ainda restar alguma dúvida, chame no WhatsApp."
        />

        <div className="mt-14">
          <FaqAccordion items={FULL_FAQ} />
        </div>

        <div className="mt-14 text-center">
          <WhatsAppButton
            keyword="Dúvidas IPTV 1 Tela"
            label="Falar com o time IPTV 1 Tela"
            variant="whatsapp"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
