import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { Clock, Lock } from 'lucide-react';
import Image from 'next/image';
import ContactForm from '@/components/shared/ContactForm';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import WeChatModal from '@/components/shared/WeChatModal';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });

  return {
    title: t('title'),
    description: t('subtitle'),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'contact' });

  return (
    <>
      {/* Hero Section */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2074&auto=format&fit=crop"
            alt="Hong Kong cityscape"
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

      {/* Contact Section */}
      <section className="section-padding bg-background">
        <div className="container-premium">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Form */}
            <div>
              <div className="bg-card rounded-xl border border-border/50 p-8 shadow-sm">
                <ContactForm />
              </div>

              {/* Trust Signals */}
              <div className="mt-6 flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2 text-copper" />
                  {t('trust.response')}
                </div>
                <div className="flex items-center">
                  <Lock className="w-4 h-4 mr-2 text-copper" />
                  {t('trust.confidential')}
                </div>
              </div>
            </div>

            {/* Alternative Contact */}
            <div>
              <div className="relative overflow-hidden bg-charcoal rounded-xl p-8 text-cream">
                {/* Subtle background pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(184,115,51,0.3)_0%,_transparent_50%)]" />
                </div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-semibold mb-6 text-cream" style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}>
                    {t('alternative.title')}
                  </h3>

                  <div className="space-y-4">
                    {/* WhatsApp */}
                    <WhatsAppButton
                      size="lg"
                      className="w-full py-6 text-lg"
                    />

                    {/* WeChat */}
                    <WeChatModal
                      variant="outline"
                      size="lg"
                      className="w-full py-6 text-lg border-warm-gray/30 text-cream hover:bg-warm-gray/10"
                    />
                  </div>

                  {/* Additional Info */}
                  <div className="mt-8 pt-8 border-t border-warm-gray/20">
                    <h4 className="font-medium mb-4 text-copper-light">Office Hours</h4>
                    <p className="text-warm-gray">Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className="text-warm-gray">Saturday: 10:00 AM - 2:00 PM</p>
                    <p className="text-warm-gray">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
