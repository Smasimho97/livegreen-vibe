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
import { qualityApproach, complianceTags, riskStatuses } from '../../data/content';
import styles from './Quality.module.css';

export default function Quality() {
  return (
    <>
      <Meta
        title="Quality & Compliance"
        description="Quality assurance as a controlled process connecting approved design, materials, production, third-party evidence, shipping release and handover."
      />

      <Hero
        eyebrow="Quality & compliance"
        heading="Quality must be designed, documented and monitored."
        lead="International quality assurance is not a final inspection. It is a controlled process connecting approved design, materials, factory production, third-party evidence, shipping release, site receipt and final handover."
        image="/assets/images/panel-install.jpg"
        alt="Quality-controlled façade panel installation"
        caption="Illustrative installation and quality-control scene"
        actions={<Button to={`${routes.contact}#project-fit`}>Discuss your quality plan</Button>}
      />

      <Section>
        <Container>
          <SectionIntro
            eyebrow="LiveGreen quality approach"
            heading="Make quality visible before problems reach the site."
          />
          <Figure
            src="/assets/images/factory-steel.jpg"
            alt="Factory production monitoring and quality visibility"
            caption="Illustrative factory production monitoring and quality-control visibility"
            ratio="16 / 7"
            className={styles.banner}
          />
          <CardGrid>
            {qualityApproach.map((item) => (
              <FeatureCard key={item.title} title={item.title}>{item.body}</FeatureCard>
            ))}
          </CardGrid>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SplitContent>
            <div>
              <SectionIntro
                eyebrow="Compliance is project-specific"
                heading="No single certificate makes a building acceptable everywhere."
              >
                <p>
                  Requirements vary by jurisdiction, building type, occupancy, height, climate, site and
                  delivery model. LiveGreen coordinates evidence and responsibilities with qualified local
                  and third-party professionals.
                </p>
              </SectionIntro>
              <TagCloud tags={complianceTags} />
              <FinePrint>
                LiveGreen does not claim to issue governmental approvals or professional certifications.
                We coordinate the appropriate qualified organizations and project team members.
              </FinePrint>
            </div>
            <ContainedImage
              src="/assets/photos/04-blue-lowrise.jpg"
              alt="Low-rise modular housing reference"
              caption="Representative completed-building reference"
            />
          </SplitContent>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SectionIntro
            eyebrow="Risk visibility"
            heading="The client should never discover a factory problem only after delivery."
            light
          />
          <dl className={styles.dashboard}>
            {riskStatuses.map((status) => (
              <div key={status.level} className={`${styles.status} ${styles[status.tone]}`}>
                <dt className={styles.level}>{status.level}</dt>
                <dd className={styles.meaning}>{status.meaning}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.note}>
            LiveGreen reporting is designed to make schedule, quality, documentation and interface risks
            understandable to non-factory stakeholders.
          </p>
        </Container>
      </Section>
    </>
  );
}
