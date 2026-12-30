import Link from 'next/link';
import ServiceEntries from '@/components/ServiceEntries';
import { servicePicture } from '@/lib/service-pictures';
import { getContent, localePath, pageMetadata } from '@/lib/i18n';

// Pre-built and refreshed in the background at most once a minute; saving in the admin portal refreshes it at once.
export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { servicesPage } = await getContent(lang);
  return pageMetadata(lang, '/services', { title: servicesPage.meta.title, description: servicesPage.meta.description });
}

export default async function ServicesPage({ params }) {
  const { lang } = await params;
  const { services, servicesPage, ui } = await getContent(lang);
  const lp = (path) => localePath(lang, path);
  const { hero, closing } = servicesPage;
  // "Best for:" is written with its colon for the old layout; the heading doesn't need it.
  const bestForHeading = servicesPage.bestForLabel.replace(/\s*:\s*$/, '');

  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 className="title">{hero.title.rest}</h1>
        <p className="lede">{hero.lead}</p>
      </div>

      <section className="section">
        <div className="wrap">
          <ServiceEntries
            includedHeading={servicesPage.includedHeading}
            bestForHeading={bestForHeading}
            filmLabels={{ pause: ui.pauseFilm, play: ui.playFilm }}
            items={services.map((s) => ({
              id: s.id,
              name: s.title,
              eyebrow: s.eyebrow,
              body: s.body,
              included: s.included,
              bestFor: s.bestFor,
              cta: s.cta,
              ctaHref: `${lp('/contact')}?service=${s.id}#message`,
              image: servicePicture(s.id, lang),
              imageAlt: s.imageAlt,
            }))}
          />
        </div>
      </section>

      <section className="section" aria-labelledby="services-closing">
        <div className="wrap closing">
          <h2 id="services-closing" className="title title--sub">
            {closing.title}
          </h2>
          <p className="lede">{closing.text}</p>
          <Link className="btn" href={lp(closing.cta.href)}>
            {closing.cta.label}
          </Link>
        </div>
      </section>
    </>
  );
}
