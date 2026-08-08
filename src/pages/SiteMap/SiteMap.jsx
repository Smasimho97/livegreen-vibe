import { Link } from 'react-router-dom';
import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Eyebrow from '../../components/Eyebrow/Eyebrow';
import { routes } from '../../data/nav';
import styles from './SiteMap.module.css';

const links = [
  { to: routes.home, label: 'Home' },
  { to: routes.developers, label: 'Developers' },
  { to: routes.manufacturers, label: 'Manufacturers' },
  { to: routes.solutions, label: 'Solutions' },
  { to: routes.framework, label: 'How We Work' },
  { to: routes.quality, label: 'Quality' },
  { to: routes.sustainability, label: 'Sustainability' },
  { to: routes.about, label: 'About' },
  { to: routes.technologies, label: 'Building Technologies' },
  { to: routes.coastal, label: 'Coastal & Resilient Housing' },
  { to: routes.contact, label: 'Start a Project' },
];

export default function SiteMap() {
  return (
    <>
      <Meta title="Site Map" description="Every page on livegreeninternational.com." />
      <Section>
        <Container>
          <Eyebrow>Site map</Eyebrow>
          <h1>LiveGreen International</h1>
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={styles.link}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
