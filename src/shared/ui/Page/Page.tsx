import { ReactNode } from "react";
import styles from "./Page.module.scss";

interface PageProps {
  children: ReactNode;
  className?: string;
}

function Page({
  children,
  className = ''
}: PageProps) {
  return (
    <main className={[styles.page, className].filter(Boolean).join(' ')}>
      {children}
    </main>
  );
}

export default Page;