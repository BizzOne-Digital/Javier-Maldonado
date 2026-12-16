"use client";

import { PageHero } from "@/components/ui/PageHero";
import { PageTransition } from "@/components/ui/PageTransition";
import { HomeWorthRequestForm } from "@/components/forms/HomeWorthRequestForm";
import { useFormsCopy } from "@/lib/forms-copy";

export function HomeWorthPageContent() {
  const { c } = useFormsCopy();
  return (
    <PageTransition>
      <PageHero title={c.homeTitle} subtitle={c.homeText} compact />
      <section className="bg-ivory py-16 md:py-20">
        <div className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-lg md:p-8">
          <HomeWorthRequestForm />
        </div>
      </section>
    </PageTransition>
  );
}
