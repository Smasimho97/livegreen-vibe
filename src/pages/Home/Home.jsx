import { Link } from 'react-router-dom';
import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import Eyebrow from '../../components/Eyebrow/Eyebrow';
import SectionIntro from '../../components/SectionIntro/SectionIntro';
import CardGrid from '../../components/CardGrid/CardGrid';
import FeatureCard from '../../components/FeatureCard/FeatureCard';
import MediaCard from '../../components/MediaCard/MediaCard';
import ScopeGrid from '../../components/ScopeGrid/ScopeGrid';
import CtaBand from '../../components/CtaBand/CtaBand';
import { routes } from '../../data/nav';
import {
  whyLiveGreen,
  frameworkPreview,
  homeScope,
  homeApplications,
} from '../../data/content';
import styles from './Home.module.css';

export default function Home() {
  return (
    <>
      <Meta
        title="Global Building Solutions"
        description="Cross-border construction integration for developers, builders, investors and manufacturing partners."
      />

      <Hero
        eyebrow="Cross-border construction integration"
        heading="Global building solutions. Local project confidence."
        lead="LiveGreen International helps developers, builders and investors turn international manufacturing capability into locally buildable projects—and helps qualified manufacturers become ready for serious overseas opportunities."
        image="/assets/images/hero-delivery.jpg"
        alt="Integrated modular project delivery on an active construction site"
        caption="Illustrative integrated-delivery scene"
        actions={
          <>
            <Button to={`${routes.contact}#project-fit`}>Request a Project Fit Review</Button>
            <Button to={routes.manufacturers} variant="secondary">
              Become a Manufacturing Partner
            </Button>
          </>
        }
      />

      <Section tone="dark">
        <Container narrow>
          <Eyebrow light>A global housing opportunity</Eyebrow>
          <h2>Mature industrial capability can help answer the worldwide need for affordable housing.</h2>
          <p className={styles.statement}>
            Over three decades of extraordinary urban growth, China developed advanced construction
            technologies, mature material networks and disciplined large-scale supply-chain management.
            Integrated responsibly with local design, codes, approvals, finance and site delivery, that
            capability can serve communities with faster, more affordable and more resilient housing. We
            see this as more than commerce: it is responsible stewardship and, God willing, a practical
            contribution to safer homes for more families.
          </p>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro eyebrow="Who we serve" heading="One platform. Two sides of the market.">
            <p>
              We create value because we understand both the overseas developer’s risk and the
              manufacturer’s production reality.
            </p>
          </SectionIntro>

          <div className={styles.paths}>
            <article className={styles.pathCard}>
              <Eyebrow>For developers, builders &amp; investors</Eyebrow>
              <h3>Deliver faster without losing control.</h3>
              <p>
                Evaluate systems, qualify suppliers, coordinate local professionals, monitor production,
                manage cross-border logistics and prepare the site team for successful installation.
              </p>
              <Link to={routes.developers} className={styles.pathLink}>
                See how we reduce project risk <span aria-hidden="true">→</span>
              </Link>
            </article>

            <article className={styles.pathCard}>
              <Eyebrow>For manufacturers &amp; supply-chain partners</Eyebrow>
              <h3>Enter overseas markets with stronger project readiness.</h3>
              <p>
                Understand North American development procedures, documentation, code expectations,
                approvals, labor realities and client communication—before the project becomes expensive.
              </p>
              <Link to={routes.manufacturers} className={styles.pathLink}>
                See how we build market readiness <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionIntro
            eyebrow="Why LiveGreen"
            heading="We understand the project from both sides of the table."
          />
          <CardGrid>
            {whyLiveGreen.map((item) => (
              <FeatureCard key={item.title} title={item.title}>
                {item.body}
              </FeatureCard>
            ))}
          </CardGrid>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className={styles.frameworkPreview}>
            <div>
              <SectionIntro eyebrow="LiveGreen 360™" heading="From project definition to handover.">
                <p>
                  Our signature delivery framework organizes the complete cross-border journey. LiveGreen
                  may lead directly, coordinate qualified specialists, or serve purely as the client’s
                  independent international project consultant.
                </p>
              </SectionIntro>
              <Button to={routes.framework}>Explore the full framework</Button>
            </div>

            <ol className={styles.frameworkList}>
              {frameworkPreview.map((step, i) => (
                <li key={step}>
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SectionIntro
            eyebrow="Flexible by design"
            heading="Choose the role and scope that your project actually needs."
            light
          >
            <p className={styles.darkBody}>
              LiveGreen is not tied to one product, one factory or one delivery model.
            </p>
          </SectionIntro>
          <ScopeGrid items={homeScope} light />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro
            eyebrow="Representative applications"
            heading="Solutions organized around what customers need to build—not around what a factory wants to sell."
          />
          <CardGrid min="19rem">
            {homeApplications.map((item) => (
              <MediaCard key={item.title} {...item} />
            ))}
          </CardGrid>
          <p className={styles.galleryNote}>
            Representative building and delivery references are shown to illustrate project types and
            methods; they are not presented as a portfolio of completed LiveGreen projects.
          </p>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Start with the project—not the product"
        heading="Tell us what must succeed."
        body="Location, project type, schedule, approvals status, unit count, local team and your greatest risk. We will organize the first conversation around those realities."
        to={`${routes.contact}#project-fit`}
        label="Request a Project Fit Review"
      />
    </>
  );
}
