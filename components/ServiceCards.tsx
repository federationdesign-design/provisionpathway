import { ArrowIcon } from './Icons';
import type { Service } from '../content/services';
import styles from './ServiceCards.module.css';

// The three services at a glance, numbered as the business plan lists them,
// each linking down to its full section on the same page.
export default function ServiceCards({
  heading,
  linkLabel,
  services,
}: {
  heading: string;
  linkLabel: string;
  services: Service[];
}) {
  return (
    <section className={styles.section} aria-labelledby="service-cards-heading">
      <h2 className={styles.heading} id="service-cards-heading">
        {heading}
      </h2>
      <ol className={styles.cards}>
        {services.map((service, i) => (
          <li className={styles.card} key={service.id}>
            <span className={styles.number} aria-hidden="true">
              {i + 1}
            </span>
            <h3 className={styles.name}>{service.name}</h3>
            <p className={styles.summary}>{service.summary}</p>
            <a className={styles.link} href={`#${service.id}`}>
              {linkLabel}
              <span className={styles.linkHidden}>: {service.name}</span>
              <ArrowIcon className={styles.arrow} />
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
