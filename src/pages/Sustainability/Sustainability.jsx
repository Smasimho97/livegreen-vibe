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
import {
  sustainabilityPrinciples,
  intelligenceOptions,
  offGridReferences,
} from '../../data/content';

export default function Sustainability() {
  return (
    <>
      <Meta
        title="Sustainability & Smart Buildings"
        description="Resource-efficient envelopes, renewable energy, off-grid systems, intelligent controls and ecological performance monitoring."
      />

      <Hero
        eyebrow="Sustainability, resilience & building intelligence"
        heading="Performance that continues after handover."
        lead="LiveGreen can integrate resource-efficient envelopes, renewable energy, off-grid systems, intelligent controls and ecological performance monitoring according to project goals and local conditions."
        image="/assets/images/eco-smart.jpg"
        alt="Sustainable building with solar panels and monitoring equipment"
        caption="Illustrative sustainability and monitoring scene"
        actions={<Button to={`${routes.contact}#project-fit`}>Define your performance goals</Button>}
      />

      <Section>
        <Container>
          <SectionIntro
            eyebrow="Sustainable construction principles"
            heading="Sustainability is not a decorative label. It is a measurable project strategy."
          />
          <CardGrid>
            {sustainabilityPrinciples.map((item) => (
              <FeatureCard key={item.title} title={item.title}>{item.body}</FeatureCard>
            ))}
          </CardGrid>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SplitContent>
            <div>
              <SectionIntro
                eyebrow="Intelligent building options"
                heading="Add the level of intelligence that creates real operating value."
                light
              />
              <CheckList items={intelligenceOptions} light />
            </div>
            <ContainedImage
              src="/assets/images/sustainable-community.jpg"
              alt="Sustainable low-rise community with integrated landscape"
              caption="Illustrative sustainable community and landscape integration"
            />
          </SplitContent>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro
            eyebrow="Off-grid and resilient applications"
            heading="Designed for places where infrastructure cannot be assumed."
          >
            <p>
              Remote communities, islands, resorts, disaster recovery and severe-climate projects may
              require a coordinated balance of energy, water, waste, communications, maintenance and
              emergency operation.
            </p>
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
