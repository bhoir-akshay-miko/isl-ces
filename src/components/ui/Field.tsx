import { useId, type ReactNode } from "react";
import styles from "./Field.module.css";

type BaseProps = { label: string; name: string };

function Field({ label, id, children }: { label: string; id: string; children: ReactNode }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {children}
    </div>
  );
}

export function TextField({
  label,
  name,
  type = "text",
  autoComplete,
  required,
}: BaseProps & { type?: "text" | "email"; autoComplete?: string; required?: boolean }) {
  const id = useId();
  return (
    <Field label={label} id={id}>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className={styles.control}
      />
    </Field>
  );
}

export function SelectField({ label, name, options }: BaseProps & { options: string[] }) {
  const id = useId();
  return (
    <Field label={label} id={id}>
      <select id={id} name={name} className={`${styles.control} ${styles.select}`}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </Field>
  );
}

export function TextAreaField({ label, name }: BaseProps) {
  const id = useId();
  return (
    <Field label={label} id={id}>
      <textarea id={id} name={name} rows={3} className={`${styles.control} ${styles.textarea}`} />
    </Field>
  );
}
