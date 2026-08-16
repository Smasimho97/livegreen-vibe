import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import Eyebrow from '../../components/Eyebrow/Eyebrow';
import SectionIntro from '../../components/SectionIntro/SectionIntro';
import ContainedImage from '../../components/ContainedImage/ContainedImage';
import TagCloud from '../../components/TagCloud/TagCloud';
import { routes } from '../../data/nav';
import { useContent } from '../../i18n/useContent';
import styles from './Technologies.module.css';

export default function Technologies() {
  const { technologiesCopy: c, buildingSystems, beyondStructureTags } = useContent();

  return (
    <>
      <Meta title={c.meta.title} description={c.meta.description} />

      <Hero
        eyebrow={c.hero.eyebrow}
        heading={c.hero.heading}
        lead={c.hero.lead}
        image="/assets/images/panel-install.jpg"
        alt={c.hero.alt}
        caption={c.hero.caption}
        actions={<Button to={`${routes.contact}#project-fit`}>{c.hero.cta}</Button>}
      />

      <Section>
        <Container>
          <div className={styles.stack}>
            {buildingSystems.map((system) => (
              <article key={system.eyebrow} className={styles.system}>
                <div className={styles.copy}>
                  <Eyebrow>{system.eyebrow}</Eyebrow>
                  <h2>{system.heading}</h2>
                  <p className={styles.body}>{system.body}</p>

                  <h4 className={styles.label}>{c.strengthsLabel}</h4>
                  <ul className={styles.list}>
                    {system.strengths.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <h4 className={styles.label}>{c.considerationsLabel}</h4>
                  <p className={styles.body}>{system.considerations}</p>
                </div>
                <ContainedImage {...system.media} />
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionIntro eyebrow={c.beyond.eyebrow} heading={c.beyond.heading} />
          <TagCloud tags={beyondStructureTags} />
        </Container>
      </Section>
    </>
  );
}
