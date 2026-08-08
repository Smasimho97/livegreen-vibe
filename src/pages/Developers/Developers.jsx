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
import {
  developerRisks,
  developerServices,
  northAmericanRealities,
  developmentControls,
  developerContexts,
} from '../../data/content';

export default function Developers() {
  return (
    <>
      <Meta
        title="For Developers & Builders"
        description="A disciplined way for project owners to access global manufacturing capability while protecting local approvals, quality, schedule and site execution."
      />

      <Hero
        eyebrow="For developers, builders & investors"
        heading="Build faster—without losing control."
        lead="LiveGreen gives project owners a disciplined way to access global manufacturing capability while protecting local approvals, quality, schedule and site execution."
        image="/assets/images/design-review.jpg"
        alt="Developer and project team reviewing building plans"
        caption="Illustrative project advisory scene"
        actions={
          <>
            <Button to={`${routes.contact}#project-fit`}>Discuss your project</Button>
            <Button to={routes.framework} variant="secondary">See LiveGreen 360™</Button>
          </>
        }
      />

      <Section>
        <Container>
          <SectionIntro eyebrow="What you are really buying" heading="Not modules. Project certainty.">
            <p>
              A low factory price has little value if the system cannot be approved, documented, shipped,
              installed or accepted locally.
            </p>
          </SectionIntro>
          <RiskTable rows={developerRisks} />
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionIntro
            eyebrow="Where we can help"
            heading="Choose a focused assignment or an integrated role."
          />
          <ServiceColumns columns={developerServices} />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro
            eyebrow="North American realities"
            heading="International manufacturing must be integrated with local project requirements."
          >
            <p>
              LiveGreen brings practical awareness of the issues overseas suppliers frequently
              underestimate.
            </p>
          </SectionIntro>
          <TagCloud tags={northAmericanRealities} />
          <FinePrint>
            LiveGreen coordinates these requirements with qualified local professionals and does not
            replace licensed legal, architectural, engineering or certification services.
          </FinePrint>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionIntro
            eyebrow="Development controls beyond the factory"
            heading="A successful project must also satisfy finance, labor, inspection and warranty requirements."
          >
            <p>
              LiveGreen helps coordinate these workstreams with the owner, lender, quantity surveyor,
              local professionals, contractors, authorities and warranty administrators.
            </p>
          </SectionIntro>
          <CardGrid>
            {developmentControls.map((item) => (
              <FeatureCard key={item.title} title={item.title}>{item.body}</FeatureCard>
            ))}
          </CardGrid>
          <FinePrint>
            Financing, legal, code, warranty and regulated professional matters remain subject to
            jurisdiction-specific advice and qualified local parties.
          </FinePrint>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro
            eyebrow="Representative project contexts"
            heading="Different project types demand different delivery strategies."
          />
          <CardGrid min="19rem">
            {developerContexts.map((item) => (
              <MediaCard key={item.title} {...item} />
            ))}
          </CardGrid>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Project fit review"
        heading="Let us identify the interfaces before they become claims, delays or rework."
        to={`${routes.contact}#project-fit`}
        label="Start the review"
      />
    </>
  );
}
