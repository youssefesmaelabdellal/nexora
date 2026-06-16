"use client";

import { ChevronDown, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function HeroOverlay() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <div className="relative z-10 flex h-full min-h-[85vh] flex-col items-center justify-center px-4 text-center">
      <motion.h1
        className="max-w-4xl text-display-lg font-medium text-white md:text-display-xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {t("headline")}
      </motion.h1>

      <motion.p
        className="mt-6 max-w-xl text-body-lg text-nexora-text-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        {t("subheadline")}
      </motion.p>

      <motion.div
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
<Link href={`/${locale}/search`}>
          <Button variant="primary" size="lg" className="gap-2">
            {t("cta_primary")}
            <ArrowRight size={18} className={isRTL ? "rotate-180" : ""} />
          </Button>
        </Link>
        <Link href={`/${locale}/category/electronics`}>
          <Button variant="ghost" size="lg">
            {t("cta_secondary")}
          </Button>
        </Link>
      </motion.div>

      <motion.div
        className="absolute bottom-8 opacity-50"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={28} className="text-nexora-text-2" />
      </motion.div>
    </div>
  );
}
