import type { ComponentProps } from "react";
import Link from "next/link";
import styles from "./Button.module.css";

type Variant = "solid" | "outline";

const classes = (variant: Variant, className = "") =>
  `${styles.button} ${styles[variant]} ${className}`.trim();

export function ButtonLink({
  variant = "solid",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={classes(variant, className)} {...props} />;
}

export function SubmitButton({ className, ...props }: ComponentProps<"button">) {
  return <button type="submit" className={classes("solid", className)} {...props} />;
}
