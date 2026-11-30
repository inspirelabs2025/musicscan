import { Link, useLocation } from 'react-router-dom';
import { ScanLine, Search, TrendingUp } from 'lucide-react';
import { useSEO } from '@/hooks/useSEO';
import { JsonLd } from '@/components/SEO/JsonLd';
import { Button } from '@/components/ui/button';
import { AppLinks } from '@/components/core/AppLinks';
import { ValuePageLinks } from '@/components/ValuePageLinks';
import { SITE_URL, corePath, localeFromPath, matchCorePath } from '@/config/site';
import { VALUE_COPY, CORE_SEO } from '@/i18n/coreSeo';

/** Zelfde aantal als de voorgerenderde pijlerpagina; de hubs dragen de volledige lijst. */
const PILLAR_LINKS = 24;

export default function ValueLanding() {
  const { pathname } = useLocation();
  const locale = matchCorePath(pathname)?.locale ?? localeFromPath(pathname);
  const copy = VALUE_COPY[locale];
  const seo = CORE_SEO.value[locale];
  useSEO({ title: seo.title, description: seo.description });

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: seo.title,
    description: seo.description,
    url: `${SITE_URL}${corePath('value', locale)}`,
    step: copy.steps.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: step.title,
      text: step.body,
    })),
  };

  const icons = [ScanLine, Search, TrendingUp];

  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={faqSchema} />
      <JsonLd data={howToSchema} />

      <main className="max-w-4xl mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {copy.heading}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{copy.intro}</p>
          {locale === 'nl' ? (
            <p>
              <Link to="/waarde/lp" className="text-primary underline">waarde van je lp opzoeken</Link>{' · '}
              <Link to="/waarde/cd" className="text-primary underline">waarde van je cd opzoeken</Link>
            </p>
          ) : null}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Button asChild size="lg">
              <Link to="/quick-price-check">{copy.ctaPrimary}</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to={corePath('scan', locale)}>{copy.ctaSecondary}</Link>
            </Button>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-3 mb-16">
          {copy.steps.map((step, i) => {
            const Icon = icons[i] ?? ScanLine;
            return (
              <article key={step.title} className="rounded-xl border border-border bg-card p-6">
                <Icon className="w-8 h-8 text-primary mb-3" aria-hidden="true" />
                <h2 className="font-semibold text-lg mb-2">{step.title}</h2>
                <p className="text-muted-foreground text-sm">{step.body}</p>
              </article>
            );
          })}
        </section>

        {/* De enige gecrawlde pagina die naar de waardepagina's kan wijzen.
            Alleen nl, want dat is voorlopig de enige geindexeerde taal. */}
        {locale === 'nl' ? (
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-4">Wat is jouw drager waard?</h2>
            <p className="text-muted-foreground mb-4">
              De prijs hangt af van de persing en de conditie, niet van het album.{' '}
              <Link to="/waarde/lp" className="text-primary underline">Bij lp&apos;s</Link> bepalen
              catalogusnummer en matrixcode het verschil,{' '}
              <Link to="/waarde/cd" className="text-primary underline">bij cd&apos;s</Link> oplage en
              persland.
            </p>
            <ValuePageLinks limit={PILLAR_LINKS} />
          </section>
        ) : null}

        <section className="mb-16">
          <AppLinks locale={locale} />
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6">{copy.faqTitle}</h2>
          <dl className="space-y-4">
            {copy.faq.map((item) => (
              <div key={item.q} className="rounded-lg border border-border bg-card p-5">
                <dt className="font-semibold mb-1">{item.q}</dt>
                <dd className="text-muted-foreground text-sm">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </div>
  );
}
