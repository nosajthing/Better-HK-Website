'use client';

import { useTranslations } from 'next-intl';
import { Shield, Users, Crown, Target } from 'lucide-react';

const values = [
  { key: 'backing', icon: Shield },
  { key: 'service', icon: Users },
  { key: 'access', icon: Crown },
  { key: 'holistic', icon: Target },
];

export default function ValueProps() {
  const t = useTranslations('valueProps');

  return (
    <section className="section-padding bg-background">
      <div className="container-premium">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-charcoal mb-4">{t('title')}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.key}
                className="group p-8 rounded-lg border border-border/50 bg-card hover:border-copper/30 hover:shadow-lg transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-full bg-copper/10 flex items-center justify-center mb-6 group-hover:bg-copper/20 transition-colors">
                  <Icon className="w-7 h-7 text-copper" />
                </div>

                {/* Title */}
                <h3 className="text-xl mb-3 text-charcoal" style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}>
                  {t(`${value.key}.title`)}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed">
                  {t(`${value.key}.description`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
