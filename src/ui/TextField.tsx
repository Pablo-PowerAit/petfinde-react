import type { ChangeEventHandler, InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import styles from './TextField.module.css';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> & {
  label: string;
  hint?: string;
  error?: string;
  multiline?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
};

export function TextField({ label, hint, error, multiline, id, className = '', ...props }: Props) {
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className={`${styles.field} ${className}`}>
      <label htmlFor={fieldId}>{label}</label>
      {multiline
        ? <textarea id={fieldId} className={styles.input} aria-invalid={Boolean(error)} {...props as TextareaHTMLAttributes<HTMLTextAreaElement>} />
        : <input id={fieldId} className={styles.input} aria-invalid={Boolean(error)} {...props as InputHTMLAttributes<HTMLInputElement>} />}
      {hint && !error && <small>{hint}</small>}
      {error && <small className={styles.error}>{error}</small>}
    </div>
  );
}
