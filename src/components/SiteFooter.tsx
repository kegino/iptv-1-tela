import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-[#E7E0D6] bg-[#EFECE6]">
      <div className="container-page py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center gap-2.5 font-display text-xl font-bold text-[#1B2620]">
            <img
              src="/logo.webp"
              alt="Logo IPTV 1 Tela"
              title="IPTV 1 Tela"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 rounded-xl transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>
              IPTV <span className="text-[#C25934]">1 Tela</span>
            </span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5A655E]">
            IPTV 1 Tela oferece conexão individual dedicada em 4K com 35.000+ canais, filmes, séries e futebol ao vivo sem travar. Pague apenas pelo que usa com suporte humano todos os dias no WhatsApp ({WHATSAPP_DISPLAY}).
          </p>
          <div className="mt-6">
            <WhatsAppButton
              keyword="IPTV 1 Tela"
              label="Falar no WhatsApp"
              variant="whatsapp"
              size="sm"
            />
          </div>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold tracking-[0.16em] text-[#1B2620] uppercase">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#5A655E]">
            <li><Link to="/planos" className="hover:text-[#C25934] transition-colors">Planos IPTV 1 Tela</Link></li>
            <li><Link to="/beneficios" className="hover:text-[#C25934] transition-colors">Benefícios</Link></li>
            <li><Link to="/como-funciona" className="hover:text-[#C25934] transition-colors">Como Funciona</Link></li>
            <li><Link to="/teste" className="hover:text-[#C25934] transition-colors">Teste Grátis</Link></li>
            <li><Link to="/blog" className="hover:text-[#C25934] transition-colors">Blog IPTV</Link></li>
            <li><Link to="/faq" className="hover:text-[#C25934] transition-colors">Perguntas Frequentes</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold tracking-[0.16em] text-[#1B2620] uppercase">
            Atendimento & Legal
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#5A655E]">
            <li><Link to="/contato" className="hover:text-[#C25934] transition-colors">Contato</Link></li>
            <li><Link to="/politica-de-privacidade" className="hover:text-[#C25934] transition-colors">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-[#C25934] transition-colors">Termos de Uso</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#E7E0D6]">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-[#5A655E] sm:flex-row">
          <span>© {year} IPTV 1 Tela. Todos os direitos reservados.</span>
          <span>Conexão individual dedicada • 35.000+ canais em 4K</span>
        </div>
      </div>
    </footer>
  );
}
