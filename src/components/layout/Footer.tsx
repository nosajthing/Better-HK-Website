'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function Footer() {
  const t = useTranslations('footer');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 bg-charcoal text-cream">
      <div className="container-premium py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}>
              Better
            </h3>
            <p className="text-warm-gray mb-2">{t('company')}</p>
            <p className="text-warm-gray mb-2">{t('backing')}</p>
            <p className="text-warm-gray text-sm">{t('license')}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium mb-4 text-copper-light">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <Link href="/about" className="text-warm-gray hover:text-cream transition-colors">
                About
              </Link>
              <Link href="/solutions" className="text-warm-gray hover:text-cream transition-colors">
                Solutions
              </Link>
              <Link href="/contact" className="text-warm-gray hover:text-cream transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-medium mb-4 text-copper-light">Legal</h4>
            <nav className="flex flex-col space-y-2">
              <Link href="/privacy" className="text-warm-gray hover:text-cream transition-colors">
                {t('links.privacy')}
              </Link>
              <Link href="/terms" className="text-warm-gray hover:text-cream transition-colors">
                {t('links.terms')}
              </Link>
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-warm-gray/20 pt-8">
          {/* Copyright and Disclaimer */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-warm-gray text-sm">
              &copy; {currentYear} Better. {t('copyright')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
