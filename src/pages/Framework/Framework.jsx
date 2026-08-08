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
import { frameworkStages, engagementModels } from '../../data/content';

export default function Framework() {
  return (
    <>
      <Meta
        title="LiveGreen 360™"
        description="A governance framework connecting project definition, local professional requirements, manufacturing, quality control, logistics, installation and performance."
      />

      <Hero
        eyebrow="LiveGreen 360™ project delivery framework"
        heading="From vision to occupancy—delivering confidence across borders."
        lead="LiveGreen 360™ is a practical governance framework that connects project definition, local professional requirements, manufacturing reality, quality control, logistics, installation and performance."
        image="/assets/images/design-review.jpg"
        alt="Integrated project delivery review"
        caption="Illustrative coordination scene"
        actions={
          <Button to={`${routes.contact}#project-fit`}>Apply the framework to your project</Button>
        }
      />

      <Section>
        <Container>
          <SectionIntro
            eyebrow="The complete framework"
            heading="A visible chain of responsibility from first decision to final handover."
          />
          <Timeline stages={frameworkStages} />
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SplitContent>
            <div>
              <SectionIntro
                eyebrow="Engagement models"
                heading="LiveGreen can advise, supply, manage or deliver—according to the project structure."
                light
              >
                <p>
                  Our role may range from pure consulting to trading, modular supply, construction
                  management or general contracting. Regulated and licensed responsibilities are performed
                  only where legally permitted and through appropriately qualified local entities and
                  partners.
                </p>
              </SectionIntro>
              <ScopeGrid items={engagementModels} light />
            </div>
            <ContainedImage
              src="/assets/images/hero-delivery.jpg"
              alt="Integrated site and module delivery"
              caption="Illustrative integrated-delivery scene"
            />
          </SplitContent>
        </Container>
      </Section>
    </>
  );
}
