import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { Heart, Shield, TrendingUp, Check } from 'lucide-react';
import Image from 'next/image';
import ContactCTA from '@/components/sections/ContactCTA';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'solutions' });

  return {
    title: t('title'),
    description: t('subtitle'),
  };
}

const solutions = [
  {
    key: 'health',
    icon: Heart,
    color: 'text-rose-500',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-200',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop',
    benefits: [
      'Comprehensive medical coverage',
      'Access to premium hospital networks',
      'Worldwide emergency assistance',
      'Annual health screenings',
    ],
  },
  {
    key: 'life',
    icon: Shield,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop',
    benefits: [
      'Flexible coverage amounts',
      'Critical illness riders',
      'Estate planning support',
      'Tax-efficient structures',
    ],
  },
  {
    key: 'savings',
    icon: TrendingUp,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=2071&auto=format&fit=crop',
    benefits: [
      'Investment-linked options',
      'Guaranteed return plans',
      'Multi-currency solutions',
      'Retirement planning',
    ],
  },
];

export default async function SolutionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'solutions' });

  return (
    <>
      {/* Hero Section */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=2070&auto=format&fit=crop"
            alt="Business professionals"
            fill
            className="object-cover"
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-charcoal/90 via-charcoal/85 to-charcoal/80" />
        </div>
        <div className="container-premium relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-cream mb-6 drop-shadow-lg">{t('title')}</h1>
            <p className="text-xl text-cream/90 drop-shadow">{t('subtitle')}</p>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="section-padding bg-background">
        <div className="container-premium">
          <div className="space-y-20">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={solution.key}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl ${solution.bgColor} mb-6`}>
                      <Icon className={`w-8 h-8 ${solution.color}`} />
                    </div>

                    <h2 className="text-charcoal mb-4">{t(`${solution.key}.title`)}</h2>

                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                      {t(`${solution.key}.description`)}
                    </p>

                    {/* Benefits */}
                    <ul className="space-y-3">
                      {solution.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start">
                          <Check className="w-5 h-5 text-copper mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual with Image */}
                  <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                      <Image
                        src={solution.image}
                        alt={`${solution.key} insurance`}
                        fill
                        className="object-cover"
                        quality={85}
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-charcoal/20" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <ContactCTA />
    </>
  );
}
