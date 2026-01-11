import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { TrendingUp, Users, Award, DollarSign, BookOpen, Briefcase } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'careers' });

  return {
    title: t('title'),
    description: t('subtitle'),
  };
}

const benefits = [
  { key: 'income', icon: TrendingUp },
  { key: 'training', icon: BookOpen },
  { key: 'support', icon: Users },
  { key: 'recognition', icon: Award },
  { key: 'flexibility', icon: Briefcase },
  { key: 'commission', icon: DollarSign },
];

export default async function CareersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'careers' });

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2074&auto=format&fit=crop"
            alt="Professional team"
            fill
            className="object-cover"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-charcoal/95 via-charcoal/90 to-charcoal/85" />
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-copper/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-copper/20 rounded-full blur-3xl" />

        <div className="container-premium relative z-10 text-center py-20">
          <div className="max-w-4xl mx-auto">
            {/* Decorative line */}
            <div className="flex items-center justify-center mb-8">
              <div className="h-px w-12 bg-copper" />
              <div className="w-2 h-2 bg-copper rounded-full mx-4" />
              <div className="h-px w-12 bg-copper" />
            </div>

            <h1 className="text-cream mb-6 drop-shadow-lg">{t('title')}</h1>
            <p className="text-xl text-cream/90 max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow">
              {t('subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-copper hover:bg-copper-light text-white px-8 py-6 text-lg group shadow-xl"
              >
                <Link href="/contact">
                  {t('cta.primary')}
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-cream text-cream hover:bg-cream hover:text-charcoal px-8 py-6 text-lg"
              >
                <a href="#benefits">{t('cta.secondary')}</a>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Why Join Us */}
      <section className="section-padding bg-background" id="benefits">
        <div className="container-premium">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="h-px w-12 bg-copper" />
              <h2 className="text-charcoal px-4">{t('whyJoin.title')}</h2>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('whyJoin.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.key}
                  className="group relative p-8 rounded-2xl border border-border/50 bg-card hover:border-copper/30 hover:shadow-xl transition-all duration-500"
                >
                  {/* Subtle gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-copper/0 to-copper/0 group-hover:from-copper/5 group-hover:to-transparent rounded-2xl transition-all duration-500" />

                  <div className="relative">
                    <div className="w-16 h-16 rounded-xl bg-copper/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                      <Icon className="w-8 h-8 text-copper" />
                    </div>
                    <h3 className="text-xl mb-3 text-charcoal font-semibold" style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}>
                      {t(`whyJoin.benefits.${benefit.key}.title`)}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {t(`whyJoin.benefits.${benefit.key}.description`)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Backing - NFG & HKIC */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
            alt="Hong Kong skyline"
            fill
            className="object-cover"
            quality={85}
          />
          <div className="absolute inset-0 bg-charcoal/92" />
        </div>

        <div className="container-premium relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-cream mb-6 drop-shadow-lg">{t('backing.title')}</h2>
            <p className="text-xl text-warm-gray leading-relaxed drop-shadow mb-8">
              {t('backing.description')}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="p-6 rounded-xl bg-cream/5 backdrop-blur-sm border border-cream/10">
                <h3 className="text-copper-light text-lg font-semibold mb-3">{t('backing.nfg.title')}</h3>
                <p className="text-warm-gray">{t('backing.nfg.description')}</p>
              </div>
              <div className="p-6 rounded-xl bg-cream/5 backdrop-blur-sm border border-cream/10">
                <h3 className="text-copper-light text-lg font-semibold mb-3">{t('backing.hkic.title')}</h3>
                <p className="text-warm-gray">{t('backing.hkic.description')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-background">
        <div className="container-premium">
          <div className="text-center mb-16">
            <h2 className="text-charcoal mb-4">{t('process.title')}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('process.subtitle')}
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-copper/10 flex items-center justify-center">
                      <span className="text-copper font-semibold text-lg">{step}</span>
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-lg font-semibold text-charcoal mb-2">
                      {t(`process.steps.step${step}.title`)}
                    </h3>
                    <p className="text-muted-foreground">
                      {t(`process.steps.step${step}.description`)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-charcoal">
        <div className="container-premium">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-cream mb-6">{t('finalCta.title')}</h2>
            <p className="text-xl text-warm-gray mb-10">
              {t('finalCta.description')}
            </p>
            <Button
              asChild
              size="lg"
              className="bg-copper hover:bg-copper-light text-white px-8 py-6 text-lg shadow-xl"
            >
              <Link href="/contact">
                {t('finalCta.button')}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
