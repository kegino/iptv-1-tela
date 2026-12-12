import { Star, ShieldCheck, Tv } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F8F5F0] pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 6 columns — Editorial Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3D6B59]/25 bg-[#3D6B59]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#3D6B59]">
              <span className="size-2 rounded-full bg-[#3D6B59]" aria-hidden="true" />
              Conexão individual dedicada • Sem dividir banda
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#1B2620] sm:text-5xl xl:text-6xl">
              IPTV 1 Tela em 4K:{" "}
              <span className="text-[#C25934]">100% da banda</span> dedicada à sua tela
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5A655E] sm:text-lg">
              Pague apenas pelo que realmente usa. Com o <strong className="font-semibold text-[#1B2620]">plano IPTV 1 conexão</strong>, você libera mais de{" "}
              <strong className="font-semibold text-[#1B2620]">35.000 canais ao vivo</strong>, filmes, séries e futebol em 4K liso, sem travamentos e com ativação imediata a partir de{" "}
              <strong className="font-semibold text-[#1B2620]">R$35/mês</strong>.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                keyword="Teste Grátis IPTV 1 Tela"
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

            {/* Social Proof Strip */}
            <div className="mt-9 flex flex-col gap-3 border-t border-[#E7E0D6] pt-6 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex items-center gap-1.5" aria-label="Avaliação 4,9 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-4.5 fill-[#D98A1A] text-[#D98A1A]"
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-1 font-display text-base font-bold text-[#1B2620]">4,9/5</span>
              </div>
              <p className="text-sm text-[#5A655E]">
                Mais de <strong className="font-semibold text-[#1B2620]">7.900 assinantes individuais ativos</strong> no Brasil
              </p>
            </div>
          </div>

          {/* Right 6 columns — Framed Studio Editorial Image + Floating Pill Card */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-2xl">
              <div className="overflow-hidden rounded-[2rem] border-8 border-white bg-[#EFECE6] ring-1 ring-[#E7E0D6] shadow-[0_24px_48px_-16px_rgba(27,38,32,0.14)]">
                <img
                  src={heroBg}
                  alt="Sala minimalista com Smart TV rodando IPTV 1 Tela em 4K com conexão individual dedicada"
                  title="IPTV 1 Tela — Conexão individual dedicada em 4K"
                  width={1920}
                  height={1080}
                  decoding="async"
                  fetchPriority="high"
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>

              {/* Floating White Editorial Pill Card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 sm:right-6">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl sm:rounded-full border border-[#E7E0D6] bg-white px-5 py-3.5 shadow-[0_18px_36px_-12px_rgba(27,38,32,0.16)]">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#1B2620]">
                    <span className="grid size-8 place-items-center rounded-full bg-[#C25934]/12 text-[#C25934]">
                      <Tv className="size-4" aria-hidden="true" />
                    </span>
                    <span>1 Acesso Dedicado</span>
                  </div>
                  <span className="hidden sm:inline text-[#D7CDC0]" aria-hidden="true">•</span>
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#3D6B59]">
                    <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
                    <span>35.000+ Canais 4K</span>
                  </div>
                  <span className="hidden sm:inline text-[#D7CDC0]" aria-hidden="true">•</span>
                  <span className="rounded-full bg-[#EFECE6] px-3 py-1 text-xs sm:text-sm font-bold text-[#1B2620]">
                    A partir de R$35
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
