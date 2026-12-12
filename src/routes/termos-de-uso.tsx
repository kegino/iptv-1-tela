import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — IPTV 1 Tela";
const DESCRIPTION =
  "Termos de Uso do serviço IPTV 1 Tela: regras da conexão individual simultânea, vigência dos planos, suporte e responsabilidades.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Termos de Uso", item: `${SITE_URL}/termos-de-uso` },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>

      <article className="container-page pb-20 mx-auto max-w-3xl">
        <div className="rounded-3xl border border-[#E7E0D6] bg-white p-8 shadow-[0_12px_32px_-12px_rgba(27,38,32,0.06)] sm:p-12">
          <h1 className="font-display text-3xl font-bold text-[#1B2620] sm:text-5xl">
            Termos de Uso
          </h1>
          <p className="mt-3 text-sm text-[#5A655E]">Última atualização: 15 de junho de 2026</p>

          <div className="mt-8 space-y-6 leading-relaxed text-[#5A655E]">
            <section>
              <h2 className="font-display text-xl font-bold text-[#1B2620]">1. Aceitação</h2>
              <p className="mt-2">
                Ao solicitar teste ou contratar qualquer plano do IPTV 1 Tela, você confirma ter lido e concordado com os presentes Termos de Uso e com a nossa Política de Privacidade.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#1B2620]">
                2. Escopo do plano individual (1 tela)
              </h2>
              <p className="mt-2">
                A assinatura IPTV 1 Tela disponibiliza 1 (uma) conexão simultânea ativa por vez durante o ciclo contratado (mensal, trimestral, semestral ou anual). O assinante pode configurar a lista em mais de um aparelho pessoal, desde que utilize apenas um dispositivo por vez.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#1B2620]">
                3. Credenciais e uso responsável
              </h2>
              <p className="mt-2">
                Os dados de acesso são pessoais e intransferíveis. O uso simultâneo não autorizado pode ocasionar interrupções automáticas na reprodução para preservar a estabilidade da conexão dedicada.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#1B2620]">
                4. Pagamento e renovação manual
              </h2>
              <p className="mt-2">
                A liberação ocorre após a confirmação do pagamento pelo gateway oficial. Não realizamos cobrança recorrente automática: ao término do período contratado, o cliente escolhe livremente se deseja renovar.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#1B2620]">
                5. Suporte técnico
              </h2>
              <p className="mt-2">
                O suporte técnico é oferecido pelo WhatsApp em horário estendido, incluindo finais de semana e feriados, para orientações sobre players compatíveis e otimização de rede.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#1B2620]">
                6. Atualizações destes termos
              </h2>
              <p className="mt-2">
                Este documento pode ser atualizado periodicamente para refletir aprimoramentos operacionais ou legais, entrando em vigor a partir de sua publicação nesta página.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
