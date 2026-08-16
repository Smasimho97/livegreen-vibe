import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import Eyebrow from '../../components/Eyebrow/Eyebrow';
import SectionIntro from '../../components/SectionIntro/SectionIntro';
import MediaCard from '../../components/MediaCard/MediaCard';
import ScopeGrid from '../../components/ScopeGrid/ScopeGrid';
import { routes } from '../../data/nav';
import { useContent } from '../../i18n/useContent';
import styles from './Solutions.module.css';

export default function Solutions() {
  const { solutionsCopy: c, solutionBlocks, scopeLadder } = useContent();

  return (
    <>
      <Meta title={c.meta.title} description={c.meta.description} />

      <Hero
        eyebrow={c.hero.eyebrow}
        heading={c.hero.heading}
        lead={c.hero.lead}
        image="/assets/photos/16-townhome-community.jpg"
        alt={c.hero.alt}
        caption={c.hero.caption}
        actions={
          <>
            <Button to={`${routes.contact}#project-fit`}>{c.hero.ctaPrimary}</Button>
            <Button to={routes.technologies} variant="secondary">
              {c.hero.ctaSecondary}
            </Button>
          </>
        }
      />

      <Section>
        <Container>
          <div className={styles.blocks}>
            {solutionBlocks.map((block, i) => (
              <article key={block.eyebrow} className={styles.block}>
                <div className={styles.copy}>
                  <Eyebrow>{block.eyebrow}</Eyebrow>
                  <h2>{block.heading}</h2>
                  <p className={styles.body}>{block.body}</p>
                  <ul className={styles.list}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                {/* Alternate which side the image sits on for visual rhythm. */}
                <div className={i % 2 === 1 ? styles.mediaAlt : styles.media}>
                  <MediaCard {...block.media} />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SectionIntro eyebrow={c.scope.eyebrow} heading={c.scope.heading} light />
          <ScopeGrid items={scopeLadder} light />
        </Container>
      </Section>
    </>
  );
}
