import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import SectionIntro from '../../components/SectionIntro/SectionIntro';
import CardGrid from '../../components/CardGrid/CardGrid';
import FeatureCard from '../../components/FeatureCard/FeatureCard';
import ServiceColumns from '../../components/ServiceColumns/ServiceColumns';
import SplitContent from '../../components/SplitContent/SplitContent';
import ContainedImage from '../../components/ContainedImage/ContainedImage';
import MediaCard from '../../components/MediaCard/MediaCard';
import CtaBand from '../../components/CtaBand/CtaBand';
import { routes } from '../../data/nav';
import { useContent } from '../../i18n/useContent';
import styles from './Manufacturers.module.css';

export default function Manufacturers() {
  const {
    manufacturersCopy: c,
    manufacturerChallenges,
    manufacturerSupport,
    manufacturerReferences,
  } = useContent();

  return (
    <>
      <Meta title={c.meta.title} description={c.meta.description} />

      <Hero
        eyebrow={c.hero.eyebrow}
        heading={c.hero.heading}
        lead={c.hero.lead}
        image="/assets/images/factory-steel.jpg"
        alt={c.hero.alt}
        caption={c.hero.caption}
        actions={
          <>
            <Button to={`${routes.contact}#partner-application`}>{c.hero.ctaPrimary}</Button>
            <Button to={routes.quality} variant="secondary">
              {c.hero.ctaSecondary}
            </Button>
          </>
        }
      />

      <Section>
        <Container>
          <SectionIntro eyebrow={c.gap.eyebrow} heading={c.gap.heading}>
            <p>{c.gap.body}</p>
          </SectionIntro>
          <CardGrid>
            {manufacturerChallenges.map((item) => (
              <FeatureCard key={item.title} title={item.title}>
                {item.body}
              </FeatureCard>
            ))}
          </CardGrid>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionIntro eyebrow={c.support.eyebrow} heading={c.support.heading} />
          <ServiceColumns columns={manufacturerSupport} />
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SplitContent>
            <div>
              <SectionIntro eyebrow={c.why.eyebrow} heading={c.why.heading} light />
              <p className={styles.darkBody}>{c.why.body1}</p>
              <p className={styles.darkBody}>{c.why.body2}</p>
            </div>
            <ContainedImage
              src="/assets/images/port-logistics.jpg"
              alt={c.why.alt}
              caption={c.why.caption}
            />
          </SplitContent>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro eyebrow={c.references.eyebrow} heading={c.references.heading} />
          <CardGrid min="19rem">
            {manufacturerReferences.map((item) => (
              <MediaCard key={item.title} {...item} />
            ))}
          </CardGrid>
        </Container>
      </Section>

      <CtaBand
        eyebrow={c.cta.eyebrow}
        heading={c.cta.heading}
        to={`${routes.contact}#partner-application`}
        label={c.cta.label}
      />
    </>
  );
}
