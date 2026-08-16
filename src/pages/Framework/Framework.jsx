import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import SectionIntro from '../../components/SectionIntro/SectionIntro';
import Timeline from '../../components/Timeline/Timeline';
import SplitContent from '../../components/SplitContent/SplitContent';
import ScopeGrid from '../../components/ScopeGrid/ScopeGrid';
import ContainedImage from '../../components/ContainedImage/ContainedImage';
import { routes } from '../../data/nav';
import { useContent } from '../../i18n/useContent';

export default function Framework() {
  const { frameworkCopy: c, frameworkStages, engagementModels } = useContent();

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
        actions={<Button to={`${routes.contact}#project-fit`}>{c.hero.cta}</Button>}
      />

      <Section>
        <Container>
          <SectionIntro eyebrow={c.timeline.eyebrow} heading={c.timeline.heading} />
          <Timeline stages={frameworkStages} />
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SplitContent>
            <div>
              <SectionIntro eyebrow={c.engagement.eyebrow} heading={c.engagement.heading} light>
                <p>{c.engagement.body}</p>
              </SectionIntro>
              <ScopeGrid items={engagementModels} light />
            </div>
            <ContainedImage
              src="/assets/images/hero-delivery.jpg"
              alt={c.engagement.alt}
              caption={c.engagement.caption}
            />
          </SplitContent>
        </Container>
      </Section>
    </>
  );
}
