import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import Eyebrow from '../../components/Eyebrow/Eyebrow';
import SectionIntro from '../../components/SectionIntro/SectionIntro';
import CardGrid from '../../components/CardGrid/CardGrid';
import FeatureCard from '../../components/FeatureCard/FeatureCard';
import { routes, CITY_LIST } from '../../data/nav';
import { aboutStory, operatingPrinciples } from '../../data/content';
import styles from './About.module.css';

export default function About() {
  return (
    <>
      <Meta
        title="About LiveGreen International"
        description="International supply-chain management, development experience in China and North America, and accountable building delivery."
      />

      <Hero
        eyebrow="About LiveGreen International"
        heading="Built from both manufacturing reality and development responsibility."
        lead="LiveGreen International brings together international supply-chain management, development experience in China and North America, and a commitment to more efficient, resilient and accountable building delivery."
        image="/assets/images/port-logistics.jpg"
        alt="International modular supply chain operations"
        caption="Illustrative international logistics scene"
        actions={<Button to={routes.contact}>Work with LiveGreen</Button>}
      />

      <Section>
        <Container>
          <div className={styles.story}>
            {aboutStory.map((item) => (
              <article key={item.heading} className={styles.chapter}>
                <Eyebrow>{item.eyebrow}</Eyebrow>
                <h2 className={styles.chapterHeading}>{item.heading}</h2>
                <p className={styles.chapterBody}>{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionIntro
            eyebrow="Our role"
            heading="Reduce project risk without forcing one product or one factory."
          />
          <div className={styles.manifesto}>
            <blockquote className={styles.quote}>
              We approach industrialized construction from both sides of the table: the manufacturer’s
              production reality and the developer’s project risk.
            </blockquote>
            <p className={styles.chapterBody}>
              That perspective shapes every engagement. We can serve as a pure consultant protecting the
              client’s international cooperation, coordinate a defined workstream, or organize a broader
              delivery framework through qualified partners.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionIntro
            eyebrow="Our operating principles"
            heading="What clients and partners should expect from LiveGreen."
          />
          <CardGrid>
            {operatingPrinciples.map((item) => (
              <FeatureCard key={item.title} title={item.title}>{item.body}</FeatureCard>
            ))}
          </CardGrid>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionIntro
            eyebrow="Global presence"
            heading="A distributed perspective for cross-border projects."
          />
          <ul className={styles.cities}>
            {CITY_LIST.map((city) => (
              <li key={city}>{city}</li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
