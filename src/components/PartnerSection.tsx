import { m } from "framer-motion";
import { useTranslation } from "react-i18next";
import { BadgeCheck } from "lucide-react";
import { EASE, viewport } from "@/lib/motion";

/* The program's preferential rate per transaction for each new client account
   integrated with Mercado Pago checkout, read from the partner portal 2026-12-27.
   Check it there before changing the date in the footnote. */
const RATES = ["3.19% + $4.00 + IVA", "3.79% + $4.00 + IVA"];

/* The Mercado Pago partnership, as one credential plate between the client cases and
   the plans. It is deliberately smaller than a full section: the cases above are the
   proof, this is a credential. Æther Studio joined the Partners Program as Official
   Partner (Starter level). There is no badge image until we have the file from the
   partner portal. */
const PartnerSection = () => {
  const { t } = useTranslation();
  const rateLabels = t("partner.rates", { returnObjects: true }) as string[];
  const mono = "font-mono text-[10.5px] uppercase tracking-[0.14em]";

  return (
    <section id="partner" aria-labelledby="partner-title" className="relative scroll-mt-28">
      <div className="shell">
        <m.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.45, ease: EASE }}
          className="glow-border relative overflow-hidden rounded-xl border border-border bg-card text-foreground"
        >
          <div
            className="dot-field pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_55%_95%_at_0%_0%,#000_5%,transparent_70%)]"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" aria-hidden />

          <div className="relative grid lg:grid-cols-12">
            <div className="p-7 md:p-10 lg:col-span-6 lg:p-12">
              <p className={`${mono} inline-flex items-center gap-2 text-primary`}>
                <BadgeCheck className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                {t("partner.label")}
              </p>
              <h2
                id="partner-title"
                className="mt-6 max-w-[18ch] font-heading text-[clamp(1.75rem,2.6vw,2.4rem)] font-semibold leading-[1.08] tracking-[-0.03em]"
              >
                {t("partner.headline")}
              </h2>
              <p className="mt-5 max-w-[44ch] font-body text-[16px] leading-[1.55] text-foreground/70">{t("partner.body")}</p>
            </div>

            <div className="border-t border-border p-7 md:p-10 lg:col-span-6 lg:border-l lg:border-t-0 lg:p-12">
              <p className={`${mono} text-foreground-dim`}>{t("partner.ratesLabel")}</p>
              <dl className="mt-3">
                {RATES.map((rate, i) => (
                  <div key={rate} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-border py-4">
                    <dt className="font-body text-[15px] leading-[1.45] text-foreground/75">{rateLabels[i]}</dt>
                    <dd className="tnum whitespace-nowrap font-heading text-[18px] font-medium tracking-[-0.015em]">{rate}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 max-w-[58ch] font-body text-[13px] leading-[1.5] text-foreground-dim">{t("partner.footnote")}</p>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
};

export default PartnerSection;
