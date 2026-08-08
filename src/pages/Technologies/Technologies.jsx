import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import Eyebrow from '../../components/Eyebrow/Eyebrow';
import SectionIntro from '../../components/SectionIntro/SectionIntro';
import ContainedImage from '../../components/ContainedImage/ContainedImage';
import TagCloud from '../../components/TagCloud/TagCloud';
import { routes } from '../../data/nav';
import { buildingSystems, beyondStructureTags } from '../../data/content';
import styles from './Technologies.module.css';

export default function Technologies() {
  return (
    <>
      <Meta
        title="Building Technologies"
        description="Steel volumetric, concrete volumetric, panelized and hybrid construction — and how the right system gets chosen."
      />

      <Hero
        eyebrow="Building systems & technologies"
        heading="The right system is a project decision—not a sales preference."
        lead="LiveGreen works with qualified manufacturing partners across steel volumetric, concrete volumetric, panelized and hybrid construction. Selection depends on code, building type, transport, site access, schedule, finish, local labor and lifecycle needs."
        image="/assets/images/panel-install.jpg"
        alt="Panelized façade installation on a multi-storey building"
        caption="Illustrative panel installation scene"
        actions={<Button to={`${routes.contact}#project-fit`}>Compare options for your project</Button>}
      />

      <Section>
        <Container>
          <div className={styles.stack}>
            {buildingSystems.map((system) => (
              <article key={system.eyebrow} className={styles.system}>
                <div className={styles.copy}>
                  <Eyebrow>{system.eyebrow}</Eyebrow>
                  <h2>{system.heading}</h2>
                  <p className={styles.body}>{system.body}</p>

                  <h4 className={styles.label}>Strengths</h4>
                  <ul className={styles.list}>
                    {system.strengths.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <h4 className={styles.label}>Project considerations</h4>
                  <p className={styles.body}>{system.considerations}</p>
                </div>
                <ContainedImage {...system.media} />
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <SectionIntro
            eyebrow="Beyond structure"
            heading="A complete building solution can include far more than the primary frame."
          />
          <TagCloud tags={beyondStructureTags} />
        </Container>
      </Section>
    </>
  );
}
