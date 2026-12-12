import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Planos IPTV 1 Tela — Preços Individuais a partir de R$35/mês";
const DESCRIPTION =
  "Confira os planos IPTV 1 Tela: Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280. 1 conexão individual dedicada, 35.000+ canais, 4K, filmes, séries e esportes.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos IPTV 1 Tela",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `IPTV 1 Tela ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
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
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos IPTV 1 Tela"
          title={
            <>
              Escolha seu plano individual e{" "}
              <span className="text-[#C25934]">assista hoje mesmo</span>
            </>
          }
          description="Catálogo idêntico de 35.000+ canais, filmes e séries em 4K em todos os períodos. Sem fidelidade e sem cobrança automática."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-[#E7E0D6] bg-[#1B2620] p-8 text-center text-[#F8F5F0] sm:p-12">
          <h2 className="font-display text-2xl font-bold text-[#F8F5F0] sm:text-3xl">
            Quer validar a qualidade 4K na sua TV antes de escolher?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#F8F5F0]/80">
            Solicite um teste gratuito no WhatsApp ou conclua sua assinatura agora com ativação em poucos minutos.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Planos IPTV 1 Tela"
              label="Fazer Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura Planos IPTV 1 Tela"
              label="Assinar Agora"
              variant="primary"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
