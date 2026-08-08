import { useState } from 'react';
import Button from '../Button/Button';
import { CONTACT_EMAIL } from '../../data/nav';
import styles from './InquiryForm.module.css';

/**
 * Field-driven inquiry form. Both contact forms share this — they differ only
 * in their field list, subject line and submit label.
 *
 * Submission currently assembles a `mailto:` link, matching the original
 * static site. That requires a local mail client, which the deployment notes
 * flag as a pre-launch item. To move to a real endpoint, replace the body of
 * `handleSubmit` with a fetch to your form service and drive `status` from the
 * response — the rest of the component needs no changes.
 */
export default function InquiryForm({ id, fields, subject, submitLabel }) {
  const initial = Object.fromEntries(
    fields.map((f) => [f.name, f.type === 'select' ? f.options[0] : ''])
  );
  const [values, setValues] = useState(initial);
  const [status, setStatus] = useState(null);

  const update = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = fields
      .map((f) => {
        const value = values[f.name] || '—';
        return f.type === 'textarea' ? `${f.label}:\n${value}\n` : `${f.label}: ${value}`;
      })
      .join('\n');

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setStatus('Your email app should now be open with these details filled in.');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate={false}>
      {fields.map((field) => {
        const fieldId = `${id}-${field.name}`;
        const wide = field.type === 'textarea' || field.wide;

        return (
          <div key={field.name} className={`${styles.field} ${wide ? styles.wide : ''}`}>
            <label htmlFor={fieldId} className={styles.label}>
              {field.label}
              {field.required && (
                <span className={styles.required} aria-hidden="true">
                  *
                </span>
              )}
            </label>

            {field.type === 'select' ? (
              <select
                id={fieldId}
                name={field.name}
                className={styles.control}
                value={values[field.name]}
                onChange={update}
              >
                {field.options.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            ) : field.type === 'textarea' ? (
              <textarea
                id={fieldId}
                name={field.name}
                rows={4}
                className={`${styles.control} ${styles.textarea}`}
                placeholder={field.placeholder}
                required={field.required}
                value={values[field.name]}
                onChange={update}
              />
            ) : (
              <input
                id={fieldId}
                name={field.name}
                type={field.type || 'text'}
                className={styles.control}
                placeholder={field.placeholder}
                required={field.required}
                value={values[field.name]}
                onChange={update}
              />
            )}
          </div>
        );
      })}

      <div className={styles.footer}>
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
        <p className={styles.status} role="status">
          {status}
        </p>
      </div>
    </form>
  );
}
