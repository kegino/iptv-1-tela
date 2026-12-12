import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — IPTV 1 Tela";
const DESCRIPTION =
  "Política de Privacidade do IPTV 1 Tela: como coletamos, protegemos e tratamos seus dados pessoais em conformidade com a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]} />
      </div>

      <article className="container-page pb-20 mx-auto max-w-3xl">
        <div className="rounded-3xl border border-[#E7E0D6] bg-white p-8 shadow-[0_12px_32px_-12px_rgba(27,38,32,0.06)] sm:p-12">
          <h1 className="font-display text-3xl font-bold text-[#1B2620] sm:text-5xl">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm text-[#5A655E]">Última atualização: 15 de junho de 2026</p>

          <div className="mt-8 space-y-6 leading-relaxed text-[#5A655E]">
            <section>
              <h2 className="font-display text-xl font-bold text-[#1B2620]">
                1. Dados coletados
              </h2>
              <p className="mt-2">
                O IPTV 1 Tela solicita apenas as informações mínimas necessárias para prestar o atendimento e liberar seu acesso: nome, número de WhatsApp, e-mail (quando informado) e confirmação de pagamento fornecida pelo intermediador financeiro. Nunca armazenamos dados de cartão de crédito em nossos servidores.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#1B2620]">
                2. Finalidade do tratamento
              </h2>
              <p className="mt-2">
                As informações são usadas exclusivamente para envio de credenciais de teste ou assinatura, suporte técnico na configuração dos dispositivos, avisos de renovação e melhorias operacionais. Não vendemos nem compartilhamos seus dados com terceiros para fins publicitários.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#1B2620]">
                3. Cookies e métricas
              </h2>
              <p className="mt-2">
                Utilizamos cookies essenciais para o correto funcionamento da navegação e estatísticas agregadas e anônimas de desempenho das páginas.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#1B2620]">
                4. Direitos do titular (LGPD)
              </h2>
              <p className="mt-2">
                Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar a consulta, atualização, portabilidade ou exclusão dos seus dados pessoais a qualquer momento através do nosso canal oficial de suporte.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#1B2620]">
                5. Contato sobre privacidade
              </h2>
              <p className="mt-2">
                Para dúvidas relacionadas a esta política, fale diretamente com nossa equipe pelo WhatsApp {WHATSAPP_DISPLAY}.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
