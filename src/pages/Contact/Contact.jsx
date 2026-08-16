import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Eyebrow from '../../components/Eyebrow/Eyebrow';
import CheckList from '../../components/CheckList/CheckList';
import InquiryForm from '../../components/InquiryForm/InquiryForm';
import Button from '../../components/Button/Button';
import { CONTACT_EMAIL, CITY_LIST } from '../../data/nav';
import { useContent } from '../../i18n/useContent';
import { useLanguage } from '../../i18n/LanguageContext';
import styles from './Contact.module.css';

export default function Contact() {
  const { lang } = useLanguage();
  const {
    contactCopy: c,
    projectFormFields,
    projectChecklist,
    partnerFormFields,
    partnerChecklist,
  } = useContent();

  return (
    <>
      <Meta title={c.meta.title} description={c.meta.description} />

      <Section className={styles.intro}>
        <Container>
          <Eyebrow>{c.intro.eyebrow}</Eyebrow>
          <h1>{c.intro.heading}</h1>
          <p className={styles.lead}>{c.intro.lead}</p>
        </Container>
      </Section>

      <Section id="project-fit">
        <Container>
          <div className={styles.layout}>
            <div className={styles.copy}>
              <Eyebrow>{c.project.eyebrow}</Eyebrow>
              <h2>{c.project.heading}</h2>
              <p>{c.project.body}</p>
              <CheckList items={projectChecklist} />
            </div>
            <InquiryForm
              id="project"
              fields={projectFormFields}
              subject={c.project.subject}
              submitLabel={c.project.submitLabel}
            />
          </div>
        </Container>
      </Section>

      <Section tone="soft" id="partner-application">
        <Container>
          <div className={styles.layout}>
            <div className={styles.copy}>
              <Eyebrow>{c.partner.eyebrow}</Eyebrow>
              <h2>{c.partner.heading}</h2>
              <p>{c.partner.body}</p>
              <CheckList items={partnerChecklist} />
            </div>
            <InquiryForm
              id="partner"
              fields={partnerFormFields}
              subject={c.partner.subject}
              submitLabel={c.partner.submitLabel}
            />
          </div>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <div className={styles.direct}>
            <div>
              <Eyebrow light>{c.direct.eyebrow}</Eyebrow>
              <p className={styles.email}>{CONTACT_EMAIL}</p>
              <p className={styles.cities}>{CITY_LIST[lang].join(' · ')}</p>
            </div>
            <Button href={`mailto:${CONTACT_EMAIL}`} variant="light">
              {c.direct.emailCta}
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
