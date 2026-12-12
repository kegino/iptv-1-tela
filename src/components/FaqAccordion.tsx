import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-2xl border bg-white transition-colors overflow-hidden",
              isOpen ? "border-[#C25934]/50 shadow-[0_12px_28px_-14px_rgba(27,38,32,0.12)]" : "border-[#E7E0D6]",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left transition-colors hover:bg-[#F8F5F0]/70"
            >
              <span className="font-display text-base font-semibold text-[#1B2620] sm:text-lg">
                {item.q}
              </span>
              <ChevronDown
                className={cn(
                  "size-5 shrink-0 transition-transform duration-200",
                  isOpen ? "rotate-180 text-[#C25934]" : "text-[#5A655E]",
                )}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-[#EFECE6] px-6 py-4 text-[15px] leading-relaxed text-[#5A655E]"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
