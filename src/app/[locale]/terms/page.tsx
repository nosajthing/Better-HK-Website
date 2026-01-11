import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'terms' });

  return {
    title: t('title'),
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'terms' });

  return (
    <section className="section-padding bg-background">
      <div className="container-premium">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-charcoal mb-4">{t('title')}</h1>
          <p className="text-muted-foreground mb-12">
            {t('lastUpdated')}: January 2026
          </p>

          <div className="prose prose-lg max-w-none">
            <h2>Agreement to Terms</h2>
            <p>
              By accessing and using this website, you accept and agree to be bound by these
              Terms of Service. If you do not agree to these terms, please do not use our
              website.
            </p>

            <h2>About Our Services</h2>
            <p>
              Better Insurance Brokers Limited is a licensed insurance broker in Hong Kong.
              We provide insurance brokerage services, including but not limited to health
              insurance, life insurance, and savings products.
            </p>

            <h2>Disclaimer</h2>
            <p>
              The information provided on this website is for general informational purposes
              only and should not be construed as professional advice. Insurance products and
              their features may vary. Please consult with our advisors for personalized
              recommendations.
            </p>

            <h2>No Insurance Contract</h2>
            <p>
              Nothing on this website constitutes an offer to sell or a solicitation of an
              offer to buy any insurance product. Any insurance coverage is subject to the
              terms and conditions of the applicable insurance policy.
            </p>

            <h2>Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos, and images, is
              the property of Better Insurance Brokers Limited or its content suppliers and
              is protected by copyright laws.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, Better Insurance Brokers Limited shall
              not be liable for any indirect, incidental, special, consequential, or punitive
              damages arising out of your access to or use of this website.
            </p>

            <h2>Third-Party Links</h2>
            <p>
              This website may contain links to third-party websites. We are not responsible
              for the content or privacy practices of these external sites.
            </p>

            <h2>Governing Law</h2>
            <p>
              These Terms of Service shall be governed by and construed in accordance with
              the laws of Hong Kong Special Administrative Region.
            </p>

            <h2>Regulatory Information</h2>
            <p>
              Better Insurance Brokers Limited is licensed by the Insurance Authority of Hong
              Kong. We are committed to complying with all applicable laws and regulations
              governing insurance brokerage activities in Hong Kong.
            </p>

            <h2>Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms of Service at any time. Changes will
              be effective immediately upon posting to this website. Your continued use of the
              website constitutes acceptance of any modified terms.
            </p>

            <h2>Contact Information</h2>
            <p>
              For questions about these Terms of Service, please contact us through our
              website or via WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
