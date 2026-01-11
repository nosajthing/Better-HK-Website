'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';

// Partner insurers with official logos
const partners = [
  {
    name: 'AIA',
    logo: '/images/partners/aia-logo.png',
  },
  {
    name: 'Prudential',
    logo: '/images/partners/prudential-logo.png',
  },
  {
    name: 'AXA',
    logo: '/images/partners/axa-logo.png',
  },
  {
    name: 'Sun Life',
    logo: '/images/partners/sunlife-logo.png',
  },
  {
    name: 'Taiping',
    logo: '/images/partners/taiping-logo.png',
  },
];

export default function Partners() {
  const t = useTranslations('partners');

  return (
    <section className="section-padding bg-background overflow-hidden">
      <div className="container-premium">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-charcoal mb-4">{t('title')}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Continuous Horizontal Loop */}
        <div className="relative">
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

          {/* Scrolling container */}
          <div className="flex animate-scroll">
            {/* First set of logos */}
            {partners.map((partner) => (
              <div
                key={`${partner.name}-1`}
                className="flex-shrink-0 mx-8 transition-all duration-300"
              >
                <div className="relative w-32 h-20 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 mix-blend-multiply dark:mix-blend-screen">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={128}
                    height={80}
                    className="object-contain"
                    unoptimized
                  />
                </div>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {partners.map((partner) => (
              <div
                key={`${partner.name}-2`}
                className="flex-shrink-0 mx-8 transition-all duration-300"
              >
                <div className="relative w-32 h-20 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 mix-blend-multiply dark:mix-blend-screen">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={128}
                    height={80}
                    className="object-contain"
                    unoptimized
                  />
                </div>
              </div>
            ))}
            {/* Third set for extra smooth loop */}
            {partners.map((partner) => (
              <div
                key={`${partner.name}-3`}
                className="flex-shrink-0 mx-8 transition-all duration-300"
              >
                <div className="relative w-32 h-20 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 mix-blend-multiply dark:mix-blend-screen">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={128}
                    height={80}
                    className="object-contain"
                    unoptimized
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Note about partners */}
        <p className="text-center text-sm text-muted-foreground mt-12">
          And many more leading insurers in Hong Kong
        </p>
      </div>
    </section>
  );
}
