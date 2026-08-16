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
import { useContent } from '../../i18n/useContent';
import styles from './Coastal.module.css';

export default function Coastal() {
  const { coastalCopy: c, coastalQuestions } = useContent();

  return (
    <>
      <Meta title={c.meta.title} description={c.meta.description} />

      <Hero
        eyebrow={c.hero.eyebrow}
        heading={c.hero.heading}
        lead={c.hero.lead}
        image="/assets/photos/13-gray-balcony.jpg"
        alt={c.hero.alt}
        caption={c.hero.caption}
        actions={<Button to={`${routes.contact}#project-fit`}>{c.hero.cta}</Button>}
      />

      <Section>
        <Container>
          <SectionIntro eyebrow={c.questions.eyebrow} heading={c.questions.heading} />
          <CardGrid>
            {coastalQuestions.map((item) => (
              <FeatureCard key={item.title} title={item.title}>
                {item.body}
              </FeatureCard>
            ))}
          </CardGrid>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <SplitContent>
            <div>
              <SectionIntro eyebrow={c.rapid.eyebrow} heading={c.rapid.heading} light />
              <p className={styles.darkBody}>{c.rapid.body}</p>
              <Button to={`${routes.contact}#project-fit`} variant="light">
                {c.rapid.cta}
              </Button>
            </div>
            <ContainedImage
              src="/assets/photos/06-adu-crane-lift.jpg"
              alt={c.rapid.alt}
              caption={c.rapid.caption}
            />
          </SplitContent>
        </Container>
      </Section>
    </>
  );
}
