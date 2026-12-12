import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis IPTV 1 Tela — Liberação Rápida no WhatsApp";
const DESCRIPTION =
  "Solicite agora seu teste grátis do IPTV 1 Tela e confira 35.000+ canais, filmes, séries e futebol em 4K sem travar. Sem cartão de crédito e ativação em minutos.";

const INCLUDES = [
  "1 conexão individual dedicada liberada em minutos",
  "Acesso completo a 35.000+ canais ao vivo em 4K, Full HD, HD e SD",
  "Catálogo de filmes, séries, desenhos e conteúdos legendados/dublados",
  "Futebol ao vivo e canais de esportes pay-per-view",
  "Compatível com Smart TV, Android, iPhone, Fire Stick, TV Box e MAG",
  "Atendimento humano no WhatsApp sem cadastro de cartão",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Teste IPTV 1 Tela"
              title={
                <>
                  Experimente o IPTV 1 Tela{" "}
                  <span className="text-[#C25934]">sem pagar nada</span>
                </>
              }
              description="Valide na sua própria TV e internet a fluidez da nossa conexão individual dedicada antes de fechar qualquer plano."
              center={false}
            />

            <ul className="mt-8 space-y-3.5">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#1B2620]">
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-[#3D6B59]"
                    aria-hidden="true"
                  />
                  <span className="text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis IPTV 1 Tela"
                label="Solicitar Teste Grátis"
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

          <aside className="lg:col-span-5 rounded-[2rem] bg-[#1B2620] p-8 text-[#F8F5F0] shadow-[0_24px_48px_-16px_rgba(27,38,32,0.22)] sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E88C6B]">
              Liberação imediata
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#F8F5F0] sm:text-3xl">
              3 passos rápidos para testar agora
            </h2>
            <ol className="mt-6 space-y-5 text-sm leading-relaxed text-[#F8F5F0]/85">
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#3D6B59] font-display text-xs font-bold text-white">
                  1
                </span>
                <span>
                  Toque em <strong className="text-white">"Solicitar Teste Grátis"</strong> para abrir o WhatsApp com a mensagem já pronta.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#3D6B59] font-display text-xs font-bold text-white">
                  2
                </span>
                <span>
                  Informe se deseja testar na Smart TV, celular, Fire Stick ou TV Box para receber o app ideal.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#3D6B59] font-display text-xs font-bold text-white">
                  3
                </span>
                <span>
                  Receba sua lista individual e assista aos 35.000+ canais em 4K na hora, sem compromisso.
                </span>
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
