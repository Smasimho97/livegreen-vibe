import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import SectionIntro from '../../components/SectionIntro/SectionIntro';
import CardGrid from '../../components/CardGrid/CardGrid';
import FeatureCard from '../../components/FeatureCard/FeatureCard';
import SplitContent from '../../components/SplitContent/SplitContent';
import ContainedImage from '../../components/ContainedImage/ContainedImage';
import { routes } from '../../data/nav';
import { coastalQuestions } from '../../data/content';
import styles from './Coastal.module.css';

export default function Coastal() {
  return (
    <>
      <Meta
        title="Coastal & Resilient Housing"
        description="Coordinated wind, moisture, corrosion, energy, transport, approvals and recovery planning for coastal and island projects."
      />

      <Hero
        eyebrow="Coastal & resilient housing"
        heading="Built for exposure, urgency and difficult logistics."
        lead="Florida, Puerto Rico, island and coastal projects require more than rapid manufacturing. They require coordinated wind, moisture, corrosion, energy, transport, local approvals and recovery planning."
        image="/assets/photos/13-gray-balcony.jpg"
        alt="Contemporary coastal-capable multifamily building"
        caption="Representative building reference"
        actions={<Button to={`${routes.contact}#project-fit`}>Discuss a coastal project</Button>}
      />

      <Section>
        <Container>
          <SectionIntro
            eyebrow="Project questions that must be answered early"
            heading="Resilience must be integrated into the delivery strategy."
          />
          <CardGrid>
            {coastalQuestions.map((item) => (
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
                eyebrow="Rapid delivery without shortcuts"
                heading="Speed comes from preparation, repetition and parallel work—not from ignoring local requirements."
                light
              />
              <p className={styles.darkBody}>
                LiveGreen can help define repeatable housing types, qualify manufacturing capacity,
                coordinate professional review, organize documentation, monitor production, sequence
                shipping and prepare local installation teams.
              </p>
              <Button to={`${routes.contact}#project-fit`} variant="light">
                Request a resilience review
              </Button>
            </div>
            <ContainedImage
              src="/assets/photos/06-adu-crane-lift.jpg"
              alt="Rapid modular unit delivery by crane"
              caption="Representative rapid-delivery method"
            />
          </SplitContent>
        </Container>
      </Section>
    </>
  );
}
