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
import {
  manufacturerChallenges,
  manufacturerSupport,
  manufacturerReferences,
} from '../../data/content';
import styles from './Manufacturers.module.css';

export default function Manufacturers() {
  return (
    <>
      <Meta
        title="For Manufacturing Partners"
        description="How LiveGreen helps qualified manufacturers become ready for serious overseas projects."
      />

      <Hero
        eyebrow="For manufacturing partners"
        heading="Turn manufacturing strength into overseas project readiness."
        lead="LiveGreen helps qualified Chinese and Asian manufacturers understand how North American developers buy, approve, document, inspect and deliver building projects."
        image="/assets/images/factory-steel.jpg"
        alt="Steel modular manufacturing facility"
        caption="Illustrative factory-management scene"
        actions={
          <>
            <Button to={`${routes.contact}#partner-application`}>Apply to our partner network</Button>
            <Button to={routes.quality} variant="secondary">Review quality expectations</Button>
          </>
        }
      />

      <Section>
        <Container>
          <SectionIntro
            eyebrow="The market gap"
            heading="A strong factory is not automatically an export-ready project partner."
          >
            <p>
              Overseas clients evaluate far more than product price. They need evidence that the factory
              can work within an unfamiliar development, legal, technical and commercial environment.
            </p>
          </SectionIntro>
          <CardGrid>
            {manufacturerChallenges.map((item) => (
              <FeatureCard key={item.title} title={item.title}>{item.body}</FeatureCard>
            ))}
          </CardGrid>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionIntro
            eyebrow="How LiveGreen supports manufacturers"
            heading="A market-development and delivery platform—not a one-time sales agent."
          />
          <ServiceColumns columns={manufacturerSupport} />
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SplitContent>
            <div>
              <SectionIntro
                eyebrow="Why factories work with us"
                heading="We know the Chinese manufacturing environment—and the North American development environment."
                light
              />
              <p className={styles.darkBody}>
                LiveGreen understands how Chinese materials, component suppliers, factory management,
                quotation practices, payment expectations and relationship dynamics actually work. We also
                understand why North American developers demand defined scope, licensed responsibility,
                code evidence, insurance, scheduling discipline, change control, inspections and
                contractual accountability.
              </p>
              <p className={styles.darkBody}>
                Our role is to make cooperation workable for both ends—not simply to translate language or
                introduce parties.
              </p>
            </div>
            <ContainedImage
              src="/assets/images/port-logistics.jpg"
              alt="International logistics coordination at a container port"
              caption="Illustrative cross-border logistics scene"
            />
          </SplitContent>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro
            eyebrow="Representative system and project references"
            heading="Manufacturing partners may support many building types, but each requires honest capability matching."
          />
          <CardGrid min="19rem">
            {manufacturerReferences.map((item) => (
              <MediaCard key={item.title} {...item} />
            ))}
          </CardGrid>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Partner qualification"
        heading="Show us the capability you can prove—and the markets you are ready to serve."
        to={`${routes.contact}#partner-application`}
        label="Apply to the network"
      />
    </>
  );
}
