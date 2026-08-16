import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import SectionIntro from '../../components/SectionIntro/SectionIntro';
import RiskTable from '../../components/RiskTable/RiskTable';
import ServiceColumns from '../../components/ServiceColumns/ServiceColumns';
import TagCloud from '../../components/TagCloud/TagCloud';
import CardGrid from '../../components/CardGrid/CardGrid';
import FeatureCard from '../../components/FeatureCard/FeatureCard';
import MediaCard from '../../components/MediaCard/MediaCard';
import FinePrint from '../../components/FinePrint/FinePrint';
import CtaBand from '../../components/CtaBand/CtaBand';
import { routes } from '../../data/nav';
import { useContent } from '../../i18n/useContent';

export default function Developers() {
  const {
    developersCopy: c,
    developerRisks,
    developerServices,
    northAmericanRealities,
    developmentControls,
    developerContexts,
  } = useContent();

  return (
    <>
      <Meta title={c.meta.title} description={c.meta.description} />

      <Hero
        eyebrow={c.hero.eyebrow}
        heading={c.hero.heading}
        lead={c.hero.lead}
        image="/assets/images/design-review.jpg"
        alt={c.hero.alt}
        caption={c.hero.caption}
        actions={
          <>
            <Button to={`${routes.contact}#project-fit`}>{c.hero.ctaPrimary}</Button>
            <Button to={routes.framework} variant="secondary">
              {c.hero.ctaSecondary}
            </Button>
          </>
        }
      />

      <Section>
        <Container>
          <SectionIntro eyebrow={c.buying.eyebrow} heading={c.buying.heading}>
            <p>{c.buying.body}</p>
          </SectionIntro>
          <RiskTable rows={developerRisks} />
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionIntro eyebrow={c.help.eyebrow} heading={c.help.heading} />
          <ServiceColumns columns={developerServices} />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro eyebrow={c.realities.eyebrow} heading={c.realities.heading}>
            <p>{c.realities.body}</p>
          </SectionIntro>
          <TagCloud tags={northAmericanRealities} />
          <FinePrint>{c.realities.fine}</FinePrint>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionIntro eyebrow={c.controls.eyebrow} heading={c.controls.heading}>
            <p>{c.controls.body}</p>
          </SectionIntro>
          <CardGrid>
            {developmentControls.map((item) => (
              <FeatureCard key={item.title} title={item.title}>
                {item.body}
              </FeatureCard>
            ))}
          </CardGrid>
          <FinePrint>{c.controls.fine}</FinePrint>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro eyebrow={c.contexts.eyebrow} heading={c.contexts.heading} />
          <CardGrid min="19rem">
            {developerContexts.map((item) => (
              <MediaCard key={item.title} {...item} />
            ))}
          </CardGrid>
        </Container>
      </Section>

      <CtaBand
        eyebrow={c.cta.eyebrow}
        heading={c.cta.heading}
        to={`${routes.contact}#project-fit`}
        label={c.cta.label}
      />
    </>
  );
}
