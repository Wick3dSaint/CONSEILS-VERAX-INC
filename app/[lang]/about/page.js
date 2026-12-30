import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { Headline, RichText } from '@/components/Text';
import { getContent, localePath, pageMetadata } from '@/lib/i18n';

// Pre-built and refreshed in the background at most once a minute; saving in the admin portal refreshes it at once.
export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { aboutPage } = await getContent(lang);
  const meta = pageMetadata(lang, '/about', { title: aboutPage.meta.title, description: aboutPage.meta.description });
  // Set aboutPage.draft to true to keep the page out of search engines.
  return aboutPage.draft ? { ...meta, robots: { index: false, follow: false } } : meta;
}

/** About us, including our approach (the old /approach page redirects here). */
export default async function AboutPage({ params }) {
  const { lang } = await params;
  const { aboutPage, approach } = await getContent(lang);
  const { note, team } = aboutPage;
  const { dictionary, commitments, steps, pledge } = approach;
  const [person] = team.people;
  const role = [person.role, person.credentials].filter(Boolean).join(', ');

  return (
    <>
      <div className="wrap page-head">
        <h1 className="title">{aboutPage.title}</h1>
      </div>

      {/* 1. The word, and a note from the founder */}
      <section id="approach" className="section" aria-label={dictionary.word}>
        <div className="wrap two">
          <div className="lexicon">
            <p className="word" lang="la">
              {dictionary.word}
            </p>
            <p className="body">
              <em lang="la">{dictionary.forms}</em> · {dictionary.label}
            </p>
            <ol>
              {dictionary.senses.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className="body">
              <RichText value={dictionary.etymology} />
            </p>
          </div>
          <div className="note">
            {note.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <footer>{note.signature}</footer>
          </div>
        </div>
      </section>

      {/* 2. Who you'll work with */}
      <section className="section" aria-labelledby="team-title">
        <div className="wrap stack">
          <Headline id="team-title" title={team.title} className="title title--sub" />
          <div className="person">
            {/* Photo to come; the mark stands in until then. */}
            <div className="person-photo">
              <LogoMark width={96} height={107} />
            </div>
            <div>
              <h3 className="person-name">{person.name}</h3>
              <p className="person-role">{role}</p>
              <p className="body">{person.bio}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Six commitments */}
      <section className="section" aria-labelledby="commitments-title">
        <div className="wrap stack">
          <Headline id="commitments-title" title={commitments.title} className="title title--sub" />
          <p className="lede">{commitments.intro}</p>
          <dl className="ruled">
            {commitments.items.map((c) => (
              <div key={c.title}>
                <dt className="term">
                  <span lang={c.titleLang}>{c.title}</span>
                  {c.subtitle && <small>{c.subtitle}</small>}
                </dt>
                <dd className="body">{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4. How we work */}
      <section id="how-we-work" className="section" aria-labelledby="steps-title">
        <div className="wrap beside">
          <div className="beside-picture">
            <img className="on" src="/media/a-propos-conseils-verax-comptable-quebec-ontario.jpg" alt={steps.imageAlt} width="1760" height="1100" loading="lazy" />
          </div>
          <div>
            <Headline id="steps-title" title={steps.title} className="title title--sub steps-title" />
            <ol className="steps">
              {steps.items.map((s, i) => (
                <li key={s.title}>
                  <span className="n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="term">{s.title}</h3>
                    <p className="body">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. Closing pledge */}
      <section className="section" aria-labelledby="pledge-title">
        <div className="wrap closing">
          <p className="eyebrow">{pledge.eyebrow}</p>
          <h2 id="pledge-title" className="title title--sub">
            {pledge.text}
          </h2>
          <Link className="btn" href={localePath(lang, pledge.cta.href)}>
            {pledge.cta.label}
          </Link>
        </div>
      </section>
    </>
  );
}
