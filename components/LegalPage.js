import Link from 'next/link';
import { localePath, pageMetadata } from '@/lib/i18n';

/** A paragraph or list item: plain text, parts mixing text and internal links, or { text } (a switchable item). */
function Parts({ value, lang }) {
  if (typeof value === 'string') return value;
  if (!Array.isArray(value)) return <Parts value={value.text} lang={lang} />;
  return value.map((part, i) =>
    typeof part === 'string' ? (
      part
    ) : (
      <Link key={i} href={localePath(lang, part.href)}>
        {part.text}
      </Link>
    ),
  );
}

function Block({ item, lang }) {
  if (item.list) {
    return (
      <ul className="legal__list">
        {item.list.map((li, i) => (
          <li key={i}>
            <Parts value={li} lang={lang} />
          </li>
        ))}
      </ul>
    );
  }
  if (item.table) {
    // One card per row (e.g. per cookie): a definition list reads well on any screen and to screen readers.
    const [, ...labels] = item.table.head;
    return (
      <div className="legal__cards">
        {item.table.rows.map(([name, ...cells]) => (
          <div key={name} className="legal__card">
            <h3 className="legal__card-title">
              <code>{name}</code>
            </h3>
            <dl>
              {labels.map((label, i) => (
                <div key={label} className="legal__card-row">
                  <dt>{label}</dt>
                  <dd>{cells[i]}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    );
  }
  return (
    <p>
      <Parts value={item.p ?? item} lang={lang} />
    </p>
  );
}

/** Metadata for a legal page: `doc` is privacy | terms | cookies | accessibility, `path` its internal path. */
export function legalMetadata(dict, lang, doc, path) {
  const page = dict.legal[doc];
  return pageMetadata(lang, path, { title: page.meta.title, description: page.meta.description });
}

/** Privacy policy, terms, cookie policy and accessibility statement share this layout. */
export default function LegalPage({ dict, lang, doc }) {
  const { legal } = dict;
  const page = legal[doc];
  return (
    <section className="hero legal" aria-labelledby="legal-title">
      <div className="container legal__inner">
        <h1 id="legal-title" className="display legal__title">
          {page.title}
        </h1>
        <p className="legal__updated">
          {legal.updatedLabel} <time dateTime={legal.version}>{legal.updatedDate}</time>
        </p>
        {page.intro.map((p, i) => (
          <p key={i} className="legal__intro">
            {p}
          </p>
        ))}

        {page.sections.length > 3 && (
          <nav className="legal__toc" aria-labelledby="legal-toc">
            <h2 id="legal-toc" className="legal__toc-title">
              {legal.tocLabel}
            </h2>
            <ol>
              {page.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.heading}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {page.sections.map((s) => (
          <section key={s.id} id={s.id} className="legal__section anchor-target" aria-labelledby={`${s.id}-h`}>
            <h2 id={`${s.id}-h`} className="legal__heading">
              {s.heading}
            </h2>
            {s.body.map((item, i) => (
              <Block key={i} item={item} lang={lang} />
            ))}
          </section>
        ))}
      </div>
    </section>
  );
}
