import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { Shield, Star, Handshake } from 'lucide-react';
import Image from 'next/image';
import ContactCTA from '@/components/sections/ContactCTA';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });

  return {
    title: t('title'),
    description: t('subtitle'),
  };
}

const values = [
  { key: 'integrity', icon: Shield },
  { key: 'excellence', icon: Star },
  { key: 'partnership', icon: Handshake },
];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'about' });

  return (
    <>
      {/* Hero Section */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=2071&auto=format&fit=crop"
            alt="Hong Kong office"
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

      {/* Our Story with Image */}
      <section className="section-padding bg-background">
        <div className="container-premium">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Image */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=2073&auto=format&fit=crop"
                alt="Professional team"
                fill
                className="object-cover"
                quality={85}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-charcoal/20" />
            </div>

            {/* Content */}
            <div>
              <div className="flex items-center mb-6">
                <div className="h-px w-12 bg-copper" />
                <h2 className="text-charcoal px-4">{t('story.title')}</h2>
              </div>

              <div className="space-y-4 text-muted-foreground">
                <p className="text-lg leading-relaxed">{t('story.p1')}</p>
                <p className="text-lg leading-relaxed">{t('story.p2')}</p>
                <p className="text-lg leading-relaxed">{t('story.p3')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission with Background */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop"
            alt="Business planning"
            fill
            className="object-cover"
            quality={85}
          />
          <div className="absolute inset-0 bg-charcoal/90" />
        </div>
        <div className="container-premium relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-cream mb-6 drop-shadow-lg">{t('mission.title')}</h2>
            <p className="text-xl text-warm-gray leading-relaxed drop-shadow">
              {t('mission.description')}
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="container-premium">
          <div className="text-center mb-16">
            <h2 className="text-charcoal">{t('values.title')}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.key}
                  className="text-center p-8 rounded-lg border border-border/50 bg-card hover:border-copper/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-copper" />
                  </div>
                  <h3 className="text-xl mb-3 text-charcoal" style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}>
                    {t(`values.${value.key}.title`)}
                  </h3>
                  <p className="text-muted-foreground">
                    {t(`values.${value.key}.description`)}
                  </p>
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
