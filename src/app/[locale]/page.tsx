import { setRequestLocale } from 'next-intl/server';
import Hero from '@/components/sections/Hero';
import ValueProps from '@/components/sections/ValueProps';
import SolutionsOverview from '@/components/sections/SolutionsOverview';
import Partners from '@/components/sections/Partners';
import ContactCTA from '@/components/sections/ContactCTA';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <ValueProps />
      <SolutionsOverview />
      <Partners />
      <ContactCTA />
    </>
  );
}
