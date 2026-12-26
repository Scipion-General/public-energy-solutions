import Link from "next/link";
import { site } from "@/content/site";
import { Placeholder } from "./Placeholder";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.name}>{site.name}</p>
          <p>
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </p>
        </div>
        <div>
          {site.legal ? (
            <address className={styles.legal}>
              {site.legal.entity}
              <br />
              {site.legal.registration}
              <br />
              {site.legal.address}
            </address>
          ) : (
            <p className={styles.legal}>
                   Company Registration: Public Energy Solutions Ltd was incorporated under company number 17649952
            </p>
          )}
        </div>
        <nav aria-label="Footer">
          <ul className={styles.links}>
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
