import Link from 'next/link';
import HeroFilm from '@/components/HeroFilm';
import Panels from '@/components/Panels';
import RevealText from '@/components/RevealText';
import { EmailLink, PhoneLink } from '@/components/ContactDetails';
import { Headline } from '@/components/Text';
import { servicePicture } from '@/lib/service-pictures';
import { getContent, localePath, pageMetadata } from '@/lib/i18n';

// Pre-built and refreshed in the background at most once a minute; saving in the admin portal refreshes it at once.
export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { home } = await getContent(lang);
  return pageMetadata(lang, '/', { title: { absolute: home.meta.title }, description: home.meta.description });
}

export default async function HomePage({ params }) {
  const { lang } = await params;
  const { home, services, site, ui } = await getContent(lang);
  const { hero, servicesBand, promise, help } = home;
  const lp = (path) => localePath(lang, path);
  let word = 0;

  return (
    <>
      {/* 1. Landing film */}
      <section className="hero--film" aria-labelledby="home-title">
        <HeroFilm t={hero} labels={{ pause: ui.pauseFilm, play: ui.playFilm }} bookHref={lp(hero.book.href)}>
          <h1 id="home-title" className="display">
            {hero.title.map((line, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {line.flatMap((w) => [
                  <span key={w} className="bw" style={{ '--i': word++ }}>
                    {w}
                  </span>,
                  ' ',
                ])}
              </span>
            ))}
          </h1>
        </HeroFilm>
      </section>

      {/* 2. Services, as picture panels (only those switched on in the admin portal) */}
      <section id="services" className="wrap panels-section" aria-labelledby="services-title">
        <h2 id="services-title" className="title">
          {servicesBand.title}
        </h2>
        <Panels
          ask={servicesBand.ask}
          included={servicesBand.included}
          filmLabels={{ pause: ui.pauseFilm, play: ui.playFilm }}
          items={services.map((s) => ({
            id: s.id,
            name: s.title,
            summary: s.summary,
            image: servicePicture(s.id, lang),
            imageAlt: s.imageAlt,
            askHref: `${lp('/contact')}?service=${s.id}#message`,
            includedHref: lp(`/services#${s.id}`),
          }))}
        />
      </section>

      {/* 3. The promise */}
      <section className="section" aria-label={promise.link.label}>
        <div className="wrap stack">
          <RevealText className="statement" text={promise.statement} />
          <dl className="tri">
            {promise.items.map((item) => (
              <div key={item.title}>
                <dt className="term">{item.title}</dt>
                <dd className="body">{item.text}</dd>
              </div>
            ))}
          </dl>
          <div>
            <Link className="textlink" href={lp(promise.link.href)}>
              {promise.link.label}
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Help is here */}
      <section className="section" aria-labelledby="help-title">
        <div className="wrap home-help">
          <div className="closing">
            <Headline id="help-title" title={help.title} className="title title--sub" />
            <p className="lede">{help.text}</p>
            <Link className="btn" href={lp(help.link.href)}>
              {help.link.label}
            </Link>
          </div>
          <dl className="tri">
            <div>
              <dt className="term">{help.labels.email}</dt>
              <dd className="body">
                <EmailLink email={site.email} />
              </dd>
            </div>
            <div>
              <dt className="term">{help.labels.phone}</dt>
              <dd className="body">
                <PhoneLink phone={site.phone} />
              </dd>
            </div>
            <div>
              <dt className="term">{help.labels.hours}</dt>
              <dd className="body">
                {site.hours}
                <br />
                <Link href={lp(help.more.href)}>{help.more.label}</Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
