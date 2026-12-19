import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Texts.module.css';

type Props = HTMLAttributes<HTMLElement> & { children: ReactNode };

export function Title({ children, className = '', ...props }: Props) {
  return <h1 className={`${styles.title} ${className}`} {...props}>{children}</h1>;
}

export function Subtitle({ children, className = '', ...props }: Props) {
  return <h2 className={`${styles.subtitle} ${className}`} {...props}>{children}</h2>;
}

export function Body({ children, className = '', ...props }: Props) {
  return <p className={`${styles.body} ${className}`} {...props}>{children}</p>;
}
