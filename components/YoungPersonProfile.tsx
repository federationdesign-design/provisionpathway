import TickList from './TickList';
import styles from './YoungPersonProfile.module.css';

type Group = { heading: string; items: string[] };

// The business plan's example young person. The notice that this is not a
// real person sits directly under the heading, before any detail, and is
// always rendered.
export default function YoungPersonProfile({
  profile,
}: {
  profile: {
    heading: string;
    notice: string;
    name: string;
    details: string[];
    body: string;
    groups: Group[];
    route: Group;
  };
}) {
  return (
    <section className={styles.section} aria-labelledby="profile-heading">
      <h2 className={styles.heading} id="profile-heading">
        {profile.heading}
      </h2>
      <p className={styles.notice}>{profile.notice}</p>

      <div className={styles.summary}>
        <h3 className={styles.name}>{profile.name}</h3>
        <p className={styles.details}>{profile.details.join(' · ')}</p>
        <p className={styles.body}>{profile.body}</p>
      </div>

      <div className={styles.groups}>
        {profile.groups.map((group) => (
          <div className={styles.group} key={group.heading}>
            <h3 className={styles.groupHeading}>{group.heading}</h3>
            <TickList className={styles.list} items={group.items} />
          </div>
        ))}
        <div className={`${styles.group} ${styles.route}`}>
          <h3 className={styles.groupHeading}>{profile.route.heading}</h3>
          <TickList className={styles.list} items={profile.route.items} ordered />
        </div>
      </div>
    </section>
  );
}
