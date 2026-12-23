import Link from "next/link";
import { ArrowUpRight } from "@/components/icons/ArrowUpRight";
import styles from "./Button.module.css";

type ButtonVariant = "dark" | "light";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  onClick?: () => void;
}

export function Button({
  href,
  children,
  variant = "dark",
  className,
  onClick,
}: ButtonProps) {
  const classes = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  return (
    <Link href={href} className={classes} onClick={onClick}>
      <span>{children}</span>
      <ArrowUpRight className={styles.icon} />
    </Link>
  );
}
