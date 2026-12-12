import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  Wifi,
  MonitorPlay,
  Globe,
  Sparkles,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do IPTV 1 Tela — Conexão Individual 4K sem Travar";
const DESCRIPTION =
  "Descubra por que o IPTV 1 Tela é a escolha mais inteligente: 100% da banda dedicada, 35.000+ canais, filmes, séries, esportes em 4K, H265 e suporte humano.";

const BENEFITS = [
  {
    icon: Zap,
    t: "100% da banda para sua tela",
    d: "Sem dividir conexão simultânea com outros aparelhos, o servidor H265 entrega carregamento instantâneo e zero buffering.",
  },
  {
    icon: Tv,
    t: "35.000+ canais ao vivo",
    d: "Canais abertos, fechados, documentários, notícias, variedades e grades internacionais em 4K, Full HD, HD e SD.",
  },
  {
    icon: Film,
    t: "Filmes e séries atualizados",
    d: "Catálogo VOD completo com lançamentos semanais, opções dubladas e legendadas, infantis e Adulto (+18) protegido.",
  },
  {
    icon: Trophy,
    t: "Futebol e esportes completos",
    d: "Brasileirão, Copa do Brasil, Libertadores, Champions, NBA, UFC, F1 e todos os pay-per-view em canais dedicados.",
  },
  {
    icon: MonitorPlay,
    t: "Instale onde preferir",
    d: "Compatível com Smart TV Samsung, LG, Roku, Android TV, Fire Stick, TV Box, celular Android, iPhone e PC — uso alternado liberado.",
  },
  {
    icon: Globe,
    t: "M3U, MAG, HLS, MPEGTS e RTMP",
    d: "Total compatibilidade com os principais protocolos e players modernos do mercado para máxima flexibilidade.",
  },
  {
    icon: Wifi,
    t: "Estável em horários de pico",
    d: "Rotas redundantes no Brasil dimensionadas para segurar finais de campeonato e estreias sem quedas.",
  },
  {
    icon: ShieldCheck,
    t: "Pagamento seguro e transparente",
    d: "Ativação imediata via Pix, cartão ou boleto sem contrato de fidelidade nem renovação automática oculta.",
  },
  {
    icon: Headphones,
    t: "Suporte humano de verdade",
    d: "Atendimento direto no WhatsApp todos os dias para configurar sua TV, otimizar o player e tirar dúvidas.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Benefícios IPTV 1 Tela"
          title={
            <>
              Economia inteligente com{" "}
              <span className="text-[#C25934]">estabilidade premium</span>
            </>
          }
          description="Veja o que torna o plano IPTV 1 conexão dedicada superior a pacotes caros e listas compartilhadas instáveis."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article
              key={t}
              className="rounded-2xl border border-[#E7E0D6] border-t-2 border-t-[#C25934] bg-white p-6 shadow-[0_12px_32px_-12px_rgba(27,38,32,0.08)] transition-all hover:-translate-y-1"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-[#3D6B59]/10 text-[#3D6B59]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#1B2620]">{t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5A655E]">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-[#1B2620] p-10 text-center text-[#F8F5F0] sm:p-14">
          <Sparkles className="mx-auto size-8 text-[#E88C6B]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-bold text-[#F8F5F0]">
            Comprove o IPTV 1 Tela na prática
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#F8F5F0]/80">
            Peça um teste gratuito no WhatsApp sem cartão de crédito e assista aos seus canais favoritos em 4K em poucos minutos.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Benefícios IPTV 1 Tela"
              label="Solicitar Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar IPTV 1 Tela"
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
