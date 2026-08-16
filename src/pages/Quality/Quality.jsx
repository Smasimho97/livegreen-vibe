import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import SectionIntro from '../../components/SectionIntro/SectionIntro';
import CardGrid from '../../components/CardGrid/CardGrid';
import FeatureCard from '../../components/FeatureCard/FeatureCard';
import Figure from '../../components/Figure/Figure';
import SplitContent from '../../components/SplitContent/SplitContent';
import TagCloud from '../../components/TagCloud/TagCloud';
import ContainedImage from '../../components/ContainedImage/ContainedImage';
import FinePrint from '../../components/FinePrint/FinePrint';
import { routes } from '../../data/nav';
import { useContent } from '../../i18n/useContent';
import styles from './Quality.module.css';

export default function Quality() {
  const { qualityCopy: c, qualityApproach, complianceTags, riskStatuses } = useContent();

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
          <SectionIntro eyebrow={c.approach.eyebrow} heading={c.approach.heading} />
          <Figure
            src="/assets/images/factory-steel.jpg"
            alt={c.approach.bannerAlt}
            caption={c.approach.bannerCaption}
            ratio="16 / 7"
            className={styles.banner}
          />
          <CardGrid>
            {qualityApproach.map((item) => (
              <FeatureCard key={item.title} title={item.title}>
                {item.body}
              </FeatureCard>
            ))}
          </CardGrid>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SplitContent>
            <div>
              <SectionIntro eyebrow={c.compliance.eyebrow} heading={c.compliance.heading}>
                <p>{c.compliance.body}</p>
              </SectionIntro>
              <TagCloud tags={complianceTags} />
              <FinePrint>{c.compliance.fine}</FinePrint>
            </div>
            <ContainedImage
              src="/assets/photos/04-blue-lowrise.jpg"
              alt={c.compliance.alt}
              caption={c.compliance.caption}
            />
          </SplitContent>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SectionIntro eyebrow={c.risk.eyebrow} heading={c.risk.heading} light />
          <dl className={styles.dashboard}>
            {riskStatuses.map((status) => (
              <div key={status.level} className={`${styles.status} ${styles[status.tone]}`}>
                <dt className={styles.level}>{status.level}</dt>
                <dd className={styles.meaning}>{status.meaning}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.note}>{c.risk.note}</p>
        </Container>
      </Section>
    </>
  );
}
