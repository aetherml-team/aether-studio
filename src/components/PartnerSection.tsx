import { m } from "framer-motion";
import { useTranslation } from "react-i18next";
import { EASE, viewport } from "@/lib/motion";
import { Section } from "@/components/Sheet";

interface RateCopy {
  label: string;
  detail: string;
}

/* The program's preferential rate per transaction for each new client account
   integrated with Mercado Pago checkout, read from the partner portal 2026-12-27.
   Check it there before changing the date in the footnote. */
const RATES = [
  { pct: "3.19%", fee: "+ $4.00 + IVA" },
  { pct: "3.79%", fee: "+ $4.00 + IVA" },
];

/* The Mercado Pago partnership, between the client cases and the plans. Æther Studio
   joined the Partners Program as Official Partner (Starter level). The name is set in
   our own type until we have the badge file from the partner portal. */
const PartnerSection = () => {
  const { t } = useTranslation();
  const rates = t("partner.rates", { returnObjects: true }) as RateCopy[];
  const card = "glow-border flex flex-col rounded-xl border border-border bg-card p-7 text-foreground md:p-8";
  const label = "font-mono text-[10.5px] uppercase tracking-[0.12em] text-primary";

  return (
    <Section id="partner" note={t("partner.note")} title={t("partner.headline")} lead={t("partner.description")}>
      <ul className="grid gap-5 lg:grid-cols-3">
        <m.li
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.45, ease: EASE }}
          className={card}
        >
          <p className={label}>{t("partner.label")}</p>
          <p className="mb-8 mt-8 font-heading text-[clamp(2rem,3vw,2.75rem)] font-semibold leading-none tracking-[-0.04em]">
            Mercado Pago
          </p>
          <p className="mt-auto border-t border-border pt-6 font-body text-[15px] leading-[1.5] text-foreground/70">
            {t("partner.body")}
          </p>
        </m.li>
        {RATES.map((rate, i) => (
          <m.li
            key={rate.pct}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.45, delay: (i + 1) * 0.05, ease: EASE }}
            className={card}
          >
            <p className={label}>{rates[i].label}</p>
            <p className="mb-8 mt-8 font-heading">
              <span className="tnum block text-[clamp(3rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.05em]">{rate.pct}</span>
              <span className="tnum mt-3 block text-[18px] font-medium leading-[1.3] tracking-[-0.02em]">
                {rate.fee} {t("partner.perTransaction")}
              </span>
            </p>
            <p className="mt-auto border-t border-border pt-6 font-body text-[15px] leading-[1.5] text-foreground/70">
              {rates[i].detail}
            </p>
          </m.li>
        ))}
      </ul>
      <p className="mt-10 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-foreground-dim">{t("partner.footnote")}</p>
    </Section>
  );
};

export default PartnerSection;
