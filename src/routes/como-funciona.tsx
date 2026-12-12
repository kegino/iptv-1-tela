import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como Funciona o IPTV 1 Tela — Ativação em Menos de 5 Minutos";
const DESCRIPTION =
  "Passo a passo de como funciona o IPTV 1 Tela: pedido de teste grátis, escolha do plano individual, instalação do aplicativo e uso em Smart TV, TV Box ou celular.";

const STEPS = [
  {
    n: "01",
    t: "Escolha seu plano ou peça o teste",
    d: "Você pode testar gratuitamente primeiro ou escolher direto entre Mensal R$35, Trimestral R$90, Semestral R$170 ou Anual R$280.",
  },
  {
    n: "02",
    t: "Informe qual aparelho vai usar",
    d: "No WhatsApp, conte se vai assistir em Smart TV (Samsung, LG, Roku, Android TV), TV Box, Fire Stick, computador ou celular.",
  },
  {
    n: "03",
    t: "Instale o player recomendado",
    d: "Indicamos o aplicativo ideal já disponível na loja oficial do seu aparelho, sem necessidade de comprar decodificadores.",
  },
  {
    n: "04",
    t: "Receba sua lista individual",
    d: "Enviamos seus dados de acesso exclusivo (M3U, XC, MAG, HLS, MPEGTS ou RTMP) com tutorial simples passo a passo.",
  },
  {
    n: "05",
    t: "Carregue os 35.000+ canais",
    d: "Em poucos segundos toda a grade de canais ao vivo, filmes, séries e esportes em 4K aparece organizada por categorias.",
  },
  {
    n: "06",
    t: "Assista com suporte contínuo",
    d: "Sempre que precisar ajustar algo, trocar de aparelho ou renovar seu acesso individual, nossa equipe atende todos os dias no WhatsApp.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como ativar o IPTV 1 Tela",
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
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
            { "@type": "ListItem", position: 2, name: "Como Funciona", item: `${SITE_URL}/como-funciona` },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Passo a passo"
          title={
            <>
              Configuração <span className="text-[#C25934]">rápida e guiada</span> para sua tela
            </>
          }
          description="Em menos de 5 minutos sua TV ou celular já está reproduzindo 35.000+ canais e filmes em 4K."
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="rounded-2xl border border-[#E7E0D6] bg-white p-7 shadow-[0_12px_32px_-12px_rgba(27,38,32,0.08)]"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-[#3D6B59] font-display text-sm font-bold text-white">
                {s.n}
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-[#1B2620]">{s.t}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5A655E]">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Ativação IPTV 1 Tela"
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
      </section>
    </div>
  );
}
