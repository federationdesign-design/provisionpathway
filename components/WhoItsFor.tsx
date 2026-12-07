import TickList from './TickList';
import styles from './WhoItsFor.module.css';

// Who the services are for, beside the barriers those young people commonly
// face. Stacked on mobile, two columns on desktop.
export default function WhoItsFor({
  forWhom,
  barriers,
}: {
  forWhom: { heading: string; lead: string; items: string[] };
  barriers: { heading: string; paragraphs: string[] };
}) {
  return (
    <section className={styles.section}>
      <div className={styles.column}>
        <h2 className={styles.heading}>{forWhom.heading}</h2>
        <p className={styles.body}>{forWhom.lead}</p>
        <TickList className={styles.body} items={forWhom.items} />
      </div>

      <div className={styles.column}>
        <h2 className={styles.heading}>{barriers.heading}</h2>
        {barriers.paragraphs.map((paragraph) => (
          <p className={styles.body} key={paragraph.slice(0, 24)}>
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
