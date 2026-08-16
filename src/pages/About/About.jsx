import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import Eyebrow from '../../components/Eyebrow/Eyebrow';
import SectionIntro from '../../components/SectionIntro/SectionIntro';
import CardGrid from '../../components/CardGrid/CardGrid';
import FeatureCard from '../../components/FeatureCard/FeatureCard';
import { routes, CITY_LIST } from '../../data/nav';
import { useLanguage } from '../../i18n/LanguageContext';
import { useContent } from '../../i18n/useContent';
import styles from './About.module.css';

export default function About() {
  const { lang } = useLanguage();
  const { aboutCopy: c, aboutStory, operatingPrinciples } = useContent();

  return (
    <>
      <Meta title={c.meta.title} description={c.meta.description} />

      <Hero
        eyebrow={c.hero.eyebrow}
        heading={c.hero.heading}
        lead={c.hero.lead}
        image="/assets/images/port-logistics.jpg"
        alt={c.hero.alt}
        caption={c.hero.caption}
        actions={<Button to={routes.contact}>{c.hero.cta}</Button>}
      />

      <Section>
        <Container>
          <div className={styles.story}>
            {aboutStory.map((item) => (
              <article key={item.heading} className={styles.chapter}>
                <Eyebrow>{item.eyebrow}</Eyebrow>
                <h2 className={styles.chapterHeading}>{item.heading}</h2>
                <p className={styles.chapterBody}>{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionIntro eyebrow={c.role.eyebrow} heading={c.role.heading} />
          <div className={styles.manifesto}>
            <blockquote className={styles.quote}>{c.role.quote}</blockquote>
            <p className={styles.chapterBody}>{c.role.body}</p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro eyebrow={c.principles.eyebrow} heading={c.principles.heading} />
          <CardGrid>
            {operatingPrinciples.map((item) => (
              <FeatureCard key={item.title} title={item.title}>
                {item.body}
              </FeatureCard>
            ))}
          </CardGrid>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionIntro eyebrow={c.presence.eyebrow} heading={c.presence.heading} />
          <ul className={styles.cities}>
            {CITY_LIST[lang].map((city) => (
              <li key={city}>{city}</li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
