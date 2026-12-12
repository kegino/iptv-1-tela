import { Check, Star } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  monthlyNote: string;
  period: string;
  keyword: string;
  featured?: boolean;
  entryHighlight?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "1 Conexão individual dedicada",
  "35.000+ Canais ao vivo",
  "Filmes e Séries sempre atualizados",
  "Qualidade 4K, Full HD, HD e SD",
  "Futebol e Esportes ao vivo",
  "Desenhos, Kids e Adulto (+18)",
  "Conteúdos Legendados e Dublados",
  "Servidores H265 sem travamentos",
  "Compatível M3U, MAG, HLS, MPEGTS, RTMP",
  "Suporte humano no WhatsApp",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    monthlyNote: "R$35,00/mês • Sem fidelidade",
    period: "1 mês de acesso individual",
    keyword: "Plano Mensal IPTV 1 Tela",
    entryHighlight: true,
    badge: "Entrada ideal",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$90",
    monthlyNote: "Equivale a R$30,00/mês",
    period: "3 meses de acesso individual",
    keyword: "Plano Trimestral IPTV 1 Tela",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    monthlyNote: "Equivale a R$28,33/mês",
    period: "6 meses de acesso individual",
    keyword: "Plano Semestral IPTV 1 Tela",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$280",
    monthlyNote: "Equivale a R$23,33/mês",
    period: "12 meses de acesso individual",
    keyword: "Plano Anual IPTV 1 Tela",
    featured: true,
    badge: "Mais econômico",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl bg-white p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1",
        plan.featured
          ? "border-2 border-[#C25934] shadow-[0_24px_48px_-16px_rgba(194,89,52,0.22)]"
          : plan.entryHighlight
            ? "border-2 border-[#3D6B59] shadow-[0_18px_36px_-16px_rgba(61,107,89,0.18)]"
            : "border border-[#E7E0D6] shadow-[0_12px_32px_-12px_rgba(27,38,32,0.08)] hover:border-[#D7CDC0]",
      )}
    >
      {plan.badge && (
        <span
          className={cn(
            "absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-xs font-bold tracking-wide text-white shadow-sm",
            plan.featured ? "bg-[#C25934]" : "bg-[#3D6B59]",
          )}
        >
          <Star className="size-3 fill-current" aria-hidden="true" /> {plan.badge}
        </span>
      )}

      <header className="border-b border-[#EFECE6] pb-5 text-center">
        <h3 className="font-display text-xl font-bold text-[#1B2620]">{plan.name}</h3>
        <div className="mt-3 flex items-baseline justify-center gap-1">
          <span className="font-display text-5xl font-bold tracking-tight text-[#1B2620]">
            {plan.price}
          </span>
        </div>
        <p className="mt-1.5 text-sm font-medium text-[#3D6B59]">{plan.period}</p>
        <p className="mt-1 text-xs text-[#5A655E]">{plan.monthlyNote}</p>
      </header>

      <ul className="mt-6 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Check
              className={cn(
                "mt-0.5 size-4 shrink-0",
                plan.featured ? "text-[#C25934]" : "text-[#3D6B59]",
              )}
              aria-hidden="true"
            />
            <span className="text-[#1B2620]/85">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2.5">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "primary" : plan.entryHighlight ? "sage" : "whatsapp"}
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} IPTV 1 Tela`}
          label="Fazer Teste Grátis"
          variant="ghost"
          size="sm"
        />
      </div>
    </article>
  );
}
