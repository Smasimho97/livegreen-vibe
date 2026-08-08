import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import Eyebrow from '../../components/Eyebrow/Eyebrow';
import SectionIntro from '../../components/SectionIntro/SectionIntro';
import MediaCard from '../../components/MediaCard/MediaCard';
import ScopeGrid from '../../components/ScopeGrid/ScopeGrid';
import { routes } from '../../data/nav';
import { solutionBlocks, scopeLadder } from '../../data/content';
import styles from './Solutions.module.css';

export default function Solutions() {
  return (
    <>
      <Meta
        title="Solutions"
        description="Delivery paths organized around what the project needs to be — users, site, approvals, schedule and operating requirements."
      />

      <Hero
        eyebrow="Solutions organized around customer needs"
        heading="What are you trying to build?"
        lead="LiveGreen begins with the project’s users, site, approvals, schedule and operating requirements. Only then do we select the construction system and delivery scope."
        image="/assets/photos/16-townhome-community.jpg"
        alt="Modern townhome community"
        caption="Representative residential application"
        actions={
          <>
            <Button to={`${routes.contact}#project-fit`}>Find the right delivery path</Button>
            <Button to={routes.technologies} variant="secondary">Compare technologies</Button>
          </>
        }
      />

      <Section>
        <Container>
          <div className={styles.blocks}>
            {solutionBlocks.map((block, i) => (
              <article key={block.eyebrow} className={styles.block}>
                <div className={styles.copy}>
                  <Eyebrow>{block.eyebrow}</Eyebrow>
                  <h2>{block.heading}</h2>
                  <p className={styles.body}>{block.body}</p>
                  <ul className={styles.list}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                {/* Alternate which side the image sits on for visual rhythm. */}
                <div className={i % 2 === 1 ? styles.mediaAlt : styles.media}>
                  <MediaCard {...block.media} />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SectionIntro
            eyebrow="Scope flexibility"
            heading="LiveGreen can support one interface or organize the whole journey."
            light
          />
          <ScopeGrid items={scopeLadder} light />
        </Container>
      </Section>
    </>
  );
}
