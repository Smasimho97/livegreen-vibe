import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Eyebrow from '../../components/Eyebrow/Eyebrow';
import CheckList from '../../components/CheckList/CheckList';
import InquiryForm from '../../components/InquiryForm/InquiryForm';
import Button from '../../components/Button/Button';
import { CONTACT_EMAIL, CITY_LIST } from '../../data/nav';
import {
  projectFormFields,
  projectChecklist,
  partnerFormFields,
  partnerChecklist,
} from '../../data/content';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <>
      <Meta
        title="Start a Project"
        description="Separate inquiry paths for project owners and for qualified manufacturing partners."
      />

      <Section className={styles.intro}>
        <Container>
          <Eyebrow>Start a conversation</Eyebrow>
          <h1>Choose the conversation that fits your role.</h1>
          <p className={styles.lead}>
            LiveGreen works with project owners and with qualified manufacturers. The questions are
            different, so the inquiry paths are separate.
          </p>
        </Container>
      </Section>

      <Section id="project-fit">
        <Container>
          <div className={styles.layout}>
            <div className={styles.copy}>
              <Eyebrow>For developers, builders &amp; investors</Eyebrow>
              <h2>Request a Project Fit Review</h2>
              <p>
                Give us enough information to understand the project’s real constraints. The form opens a
                prepared email to our team.
              </p>
              <CheckList items={projectChecklist} />
            </div>
            <InquiryForm
              id="project"
              fields={projectFormFields}
              subject="Project Fit Review request"
              submitLabel="Prepare Project Email"
            />
          </div>
        </Container>
      </Section>

      <Section tone="soft" id="partner-application">
        <Container>
          <div className={styles.layout}>
            <div className={styles.copy}>
              <Eyebrow>For manufacturers &amp; supply-chain partners</Eyebrow>
              <h2>Apply to the LiveGreen Partner Network</h2>
              <p>
                We are interested in verifiable capability, relevant project experience, quality discipline
                and willingness to adapt to overseas project requirements.
              </p>
              <CheckList items={partnerChecklist} />
            </div>
            <InquiryForm
              id="partner"
              fields={partnerFormFields}
              subject="Partner Network application"
              submitLabel="Prepare Partner Email"
            />
          </div>
        </Container>
      </Section>

      <Section tone="dark">
        <Container>
          <div className={styles.direct}>
            <div>
              <Eyebrow light>Direct contact</Eyebrow>
              <p className={styles.email}>{CONTACT_EMAIL}</p>
              <p className={styles.cities}>{CITY_LIST.join(' · ')}</p>
            </div>
            <Button href={`mailto:${CONTACT_EMAIL}`} variant="light">
              Email LiveGreen
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
