'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  const t = useTranslations('hero');

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
          alt="Hong Kong skyline"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal/85 via-charcoal/75 to-charcoal/65" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-copper/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-copper/20 rounded-full blur-3xl" />

      {/* Content */}
      <div className="container-premium relative z-10 text-center py-20">
        <div className="max-w-4xl mx-auto">
          {/* Decorative line */}
          <div className="flex items-center justify-center mb-8">
            <div className="h-px w-12 bg-copper" />
            <div className="w-2 h-2 bg-copper rounded-full mx-4" />
            <div className="h-px w-12 bg-copper" />
          </div>

          {/* Headline */}
          <h1 className="text-cream mb-6 drop-shadow-lg">
            {t('headline')}
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-cream/90 max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow">
            {t('subheadline')}
          </p>

          {/* CTA */}
          <Button
            asChild
            size="lg"
            className="bg-copper hover:bg-copper-light text-white px-8 py-6 text-lg group shadow-xl"
          >
            <Link href="/contact">
              {t('cta')}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>

          {/* Trust indicator */}
          <p className="mt-12 text-sm text-cream/70">
            Trusted by discerning clients across Hong Kong
          </p>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
