'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Heart, Shield, TrendingUp, ArrowRight } from 'lucide-react';

const solutions = [
  { key: 'health', icon: Heart, color: 'text-rose-500', bgColor: 'bg-rose-50' },
  { key: 'life', icon: Shield, color: 'text-blue-500', bgColor: 'bg-blue-50' },
  { key: 'savings', icon: TrendingUp, color: 'text-emerald-500', bgColor: 'bg-emerald-50' },
];

export default function SolutionsOverview() {
  const t = useTranslations('solutions');

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-premium">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-charcoal mb-4">{t('title')}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Solution Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((solution) => {
            const Icon = solution.icon;
            return (
              <div
                key={solution.key}
                className="group relative overflow-hidden rounded-xl bg-card border border-border/50 p-8 hover:shadow-xl transition-all duration-300"
              >
                {/* Decorative gradient */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-copper/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-copper/10 transition-colors" />

                {/* Icon */}
                <div className={`relative w-16 h-16 rounded-xl ${solution.bgColor} flex items-center justify-center mb-6`}>
                  <Icon className={`w-8 h-8 ${solution.color}`} />
                </div>

                {/* Title */}
                <h3 className="text-2xl mb-4 text-charcoal" style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}>
                  {t(`${solution.key}.title`)}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t(`${solution.key}.description`)}
                </p>

                {/* CTA */}
                <Button
                  variant="ghost"
                  asChild
                  className="group/btn p-0 h-auto text-copper hover:text-copper-dark hover:bg-transparent"
                >
                  <Link href="/solutions">
                    {t(`${solution.key}.cta`)}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
