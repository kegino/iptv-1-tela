import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-[#E7E0D6] transition-all duration-300",
        scrolled
          ? "bg-[#F8F5F0]/95 backdrop-blur-md shadow-[0_6px_24px_-12px_rgba(27,38,32,0.12)]"
          : "bg-[#F8F5F0]/90 backdrop-blur-md",
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-lg font-bold text-[#1B2620]"
          aria-label="IPTV 1 Tela — Página inicial"
        >
          <img
            src="/logo.webp"
            alt="Logo IPTV 1 Tela"
            title="IPTV 1 Tela"
            width={38}
            height={38}
            decoding="async"
            className="size-9.5 rounded-xl transition-transform duration-200 hover:scale-105 drop-shadow-sm"
          />
          <span className="tracking-tight">
            IPTV <span className="text-[#C25934]">1 Tela</span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-[#5A655E] transition-colors hover:bg-[#EFECE6] hover:text-[#1B2620]"
              activeProps={{
                className: "bg-[#EFECE6] text-[#1B2620] font-semibold",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura IPTV 1 Tela"
            label="Assinar Agora"
            variant="primary"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="lg:hidden inline-flex size-11 items-center justify-center rounded-full border border-[#E7E0D6] bg-white text-[#1B2620] hover:bg-[#EFECE6]"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#E7E0D6] bg-[#F8F5F0]">
          <nav aria-label="Menu móvel" className="container-page py-5 flex flex-col gap-1.5">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-[#5A655E] hover:bg-[#EFECE6] hover:text-[#1B2620]"
                activeProps={{
                  className: "bg-white text-[#1B2620] font-semibold border border-[#E7E0D6]",
                }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 pt-3 border-t border-[#E7E0D6]">
              <WhatsAppButton
                keyword="Teste Grátis IPTV 1 Tela"
                label="Fazer Teste Grátis"
                variant="whatsapp"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura IPTV 1 Tela"
                label="Assinar Agora"
                variant="primary"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
