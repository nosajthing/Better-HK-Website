import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'privacy' });

  return {
    title: t('title'),
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'privacy' });

  return (
    <section className="section-padding bg-background">
      <div className="container-premium">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-charcoal mb-4">{t('title')}</h1>
          <p className="text-muted-foreground mb-12">
            {t('lastUpdated')}: January 2026
          </p>

          <div className="prose prose-lg max-w-none">
            <h2>Introduction</h2>
            <p>
              Better Insurance Brokers Limited (&quot;Better&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to
              protecting the privacy and security of your personal data. This Privacy Policy
              explains how we collect, use, disclose, and safeguard your information when you
              visit our website or use our services.
            </p>

            <h2>Information We Collect</h2>
            <p>We may collect information about you in various ways, including:</p>
            <ul>
              <li>
                <strong>Personal Data:</strong> Name, email address, phone number, and other
                contact information you provide when filling out forms on our website.
              </li>
              <li>
                <strong>Usage Data:</strong> Information about how you use our website,
                including pages visited, time spent on pages, and other analytical data.
              </li>
              <li>
                <strong>Device Data:</strong> Information about your device, including IP
                address, browser type, and operating system.
              </li>
            </ul>

            <h2>How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Respond to your inquiries and provide customer support</li>
              <li>Send you relevant information about our services</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
              <li>Protect against fraudulent or illegal activity</li>
            </ul>

            <h2>Disclosure of Your Information</h2>
            <p>We may share your information with:</p>
            <ul>
              <li>Insurance companies and partners to provide you with quotes and services</li>
              <li>Service providers who assist us in operating our website and business</li>
              <li>Regulatory authorities as required by law</li>
            </ul>

            <h2>Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your
              personal data against unauthorized access, alteration, disclosure, or destruction.
            </p>

            <h2>Your Rights Under PDPO</h2>
            <p>
              Under the Personal Data (Privacy) Ordinance (PDPO), you have the right to:
            </p>
            <ul>
              <li>Access your personal data held by us</li>
              <li>Request correction of inaccurate personal data</li>
              <li>Request deletion of your personal data in certain circumstances</li>
            </ul>

            <h2>Cookies</h2>
            <p>
              Our website uses cookies and similar tracking technologies to enhance your
              browsing experience and analyze website traffic. You can control cookies through
              your browser settings.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any
              changes by posting the new Privacy Policy on this page and updating the
              &quot;Last Updated&quot; date.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or our data practices,
              please contact us through our website or via WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
