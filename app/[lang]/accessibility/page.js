import LegalPage, { legalMetadata } from '@/components/LegalPage';
import { getContent } from '@/lib/i18n';

// Pre-built; refreshed with the rest of the site (contact details come from the admin portal).
export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return legalMetadata(await getContent(lang), lang, 'accessibility', '/accessibility');
}

export default async function Page({ params }) {
  const { lang } = await params;
  return <LegalPage dict={await getContent(lang)} lang={lang} doc="accessibility" />;
}
