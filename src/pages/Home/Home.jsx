import { Link } from 'react-router-dom';
import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import Eyebrow from '../../components/Eyebrow/Eyebrow';
import SectionIntro from '../../components/SectionIntro/SectionIntro';
import CardGrid from '../../components/CardGrid/CardGrid';
import FeatureCard from '../../components/FeatureCard/FeatureCard';
import MediaCard from '../../components/MediaCard/MediaCard';
import ScopeGrid from '../../components/ScopeGrid/ScopeGrid';
import CtaBand from '../../components/CtaBand/CtaBand';
import { routes } from '../../data/nav';
import { useContent } from '../../i18n/useContent';
import styles from './Home.module.css';

export default function Home() {
  const { homeCopy: c, whyLiveGreen, frameworkPreview, homeScope, homeApplications } = useContent();

  return (
    <>
      <Meta title={c.meta.title} description={c.meta.description} />

      <Hero
        eyebrow={c.hero.eyebrow}
        heading={c.hero.heading}
        lead={c.hero.lead}
        image="/assets/images/hero-delivery.jpg"
        alt={c.hero.alt}
        caption={c.hero.caption}
        actions={
          <>
            <Button to={`${routes.contact}#project-fit`}>{c.hero.ctaPrimary}</Button>
            <Button to={routes.manufacturers} variant="secondary">
              {c.hero.ctaSecondary}
            </Button>
          </>
        }
      />

      <Section tone="dark">
        <Container narrow>
          <Eyebrow light>{c.opportunity.eyebrow}</Eyebrow>
          <h2>{c.opportunity.heading}</h2>
          <p className={styles.statement}>{c.opportunity.body}</p>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro eyebrow={c.who.eyebrow} heading={c.who.heading}>
            <p>{c.who.intro}</p>
          </SectionIntro>

          <div className={styles.paths}>
            <article className={styles.pathCard}>
              <Eyebrow>{c.who.developer.eyebrow}</Eyebrow>
              <h3>{c.who.developer.heading}</h3>
              <p>{c.who.developer.body}</p>
              <Link to={routes.developers} className={styles.pathLink}>
                {c.who.developer.link} <span aria-hidden="true">→</span>
              </Link>
            </article>

            <article className={styles.pathCard}>
              <Eyebrow>{c.who.manufacturer.eyebrow}</Eyebrow>
              <h3>{c.who.manufacturer.heading}</h3>
              <p>{c.who.manufacturer.body}</p>
              <Link to={routes.manufacturers} className={styles.pathLink}>
                {c.who.manufacturer.link} <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionIntro eyebrow={c.why.eyebrow} heading={c.why.heading} />
          <CardGrid>
            {whyLiveGreen.map((item) => (
              <FeatureCard key={item.title} title={item.title}>
                {item.body}
              </FeatureCard>
            ))}
          </CardGrid>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className={styles.frameworkPreview}>
            <div>
              <SectionIntro eyebrow={c.framework.eyebrow} heading={c.framework.heading}>
                <p>{c.framework.body}</p>
              </SectionIntro>
              <Button to={routes.framework}>{c.framework.cta}</Button>
            </div>

            <ol className={styles.frameworkList}>
              {frameworkPreview.map((step, i) => (
                <li key={step}>
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SectionIntro eyebrow={c.flexible.eyebrow} heading={c.flexible.heading} light>
            <p className={styles.darkBody}>{c.flexible.body}</p>
          </SectionIntro>
          <ScopeGrid items={homeScope} light />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro eyebrow={c.apps.eyebrow} heading={c.apps.heading} />
          <CardGrid min="19rem">
            {homeApplications.map((item) => (
              <MediaCard key={item.title} {...item} />
            ))}
          </CardGrid>
          <p className={styles.galleryNote}>{c.apps.note}</p>
        </Container>
      </Section>

      <CtaBand
        eyebrow={c.cta.eyebrow}
        heading={c.cta.heading}
        body={c.cta.body}
        to={`${routes.contact}#project-fit`}
        label={c.cta.label}
      />
    </>
  );
}
