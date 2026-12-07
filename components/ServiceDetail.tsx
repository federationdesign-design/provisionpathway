import type { Service } from '../content/services';
import BookButton from './BookButton';
import TickList from './TickList';
import styles from './ServiceDetail.module.css';

// One service in full, following the business plan's own structure for it:
// the aim, how it works, its lists, any further notes, and for the assessment
// the disclaimer. Every service ends with the booking button, never a price.
export default function ServiceDetail({
  service,
  labels,
  tinted = false,
}: {
  service: Service;
  labels: { aim: string; howItWorks: string };
  tinted?: boolean;
}) {
  const headingId = `${service.id}-heading`;

  return (
    <section
      className={`${styles.section} ${tinted ? styles.tinted : ''}`}
      id={service.id}
      aria-labelledby={headingId}
    >
      <h2 className={styles.name} id={headingId}>
        {service.name}
      </h2>
      <p className={styles.tagline}>{service.tagline}</p>

      <div className={styles.grid}>
        <div className={`${styles.block} ${styles.panel}`}>
          <h3 className={styles.heading}>{labels.aim}</h3>
          <p className={styles.body}>{service.aim}</p>
        </div>

        <div className={`${styles.block} ${styles.panel}`}>
          <h3 className={styles.heading}>{labels.howItWorks}</h3>
          {service.howItWorks.map((paragraph) => (
            <p className={styles.body} key={paragraph.slice(0, 24)}>
              {paragraph}
            </p>
          ))}
        </div>

        {service.lists.map((list) => (
          <div className={styles.block} key={list.heading}>
            <h3 className={styles.heading}>{list.heading}</h3>
            {list.lead && <p className={styles.body}>{list.lead}</p>}
            <TickList className={styles.list} items={list.items} ordered={list.ordered} />
          </div>
        ))}

        {service.notes.map((note) => (
          <div className={styles.block} key={note.heading}>
            <h3 className={styles.heading}>{note.heading}</h3>
            <p className={styles.body}>{note.body}</p>
          </div>
        ))}
      </div>

      {service.disclaimer && <p className={styles.disclaimer}>{service.disclaimer}</p>}

      <div className={styles.cta}>
        <BookButton />
      </div>
    </section>
  );
}
