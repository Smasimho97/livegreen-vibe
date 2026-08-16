import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import SectionIntro from '../../components/SectionIntro/SectionIntro';
import CardGrid from '../../components/CardGrid/CardGrid';
import FeatureCard from '../../components/FeatureCard/FeatureCard';
import SplitContent from '../../components/SplitContent/SplitContent';
import CheckList from '../../components/CheckList/CheckList';
import ContainedImage from '../../components/ContainedImage/ContainedImage';
import MediaCard from '../../components/MediaCard/MediaCard';
import { routes } from '../../data/nav';
import { useContent } from '../../i18n/useContent';

export default function Sustainability() {
  const {
    sustainabilityCopy: c,
    sustainabilityPrinciples,
    intelligenceOptions,
    offGridReferences,
  } = useContent();

  return (
    <>
      <Meta title={c.meta.title} description={c.meta.description} />

      <Hero
        eyebrow={c.hero.eyebrow}
        heading={c.hero.heading}
        lead={c.hero.lead}
        image="/assets/images/eco-smart.jpg"
        alt={c.hero.alt}
        caption={c.hero.caption}
        actions={<Button to={`${routes.contact}#project-fit`}>{c.hero.cta}</Button>}
      />

      <Section>
        <Container>
          <SectionIntro eyebrow={c.principles.eyebrow} heading={c.principles.heading} />
          <CardGrid>
            {sustainabilityPrinciples.map((item) => (
              <FeatureCard key={item.title} title={item.title}>
                {item.body}
              </FeatureCard>
            ))}
          </CardGrid>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SplitContent>
            <div>
              <SectionIntro eyebrow={c.intelligent.eyebrow} heading={c.intelligent.heading} light />
              <CheckList items={intelligenceOptions} light />
            </div>
            <ContainedImage
              src="/assets/images/sustainable-community.jpg"
              alt={c.intelligent.alt}
              caption={c.intelligent.caption}
            />
          </SplitContent>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro eyebrow={c.offGrid.eyebrow} heading={c.offGrid.heading}>
            <p>{c.offGrid.body}</p>
          </SectionIntro>
          <CardGrid min="22rem">
            {offGridReferences.map((item) => (
              <MediaCard key={item.title} {...item} />
            ))}
          </CardGrid>
        </Container>
      </Section>
    </>
  );
}
