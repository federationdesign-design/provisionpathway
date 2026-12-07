import { TickIcon } from './Icons';
import styles from './TickList.module.css';

type Item = string | { term?: string; body: string };

// A list marked with the site's green ticks, or numbered circles in the same
// green when the order matters. Shared by the inner pages.
export default function TickList({
  items,
  ordered = false,
  className = '',
}: {
  items: Item[];
  ordered?: boolean;
  className?: string;
}) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className={`${styles.list} ${className}`}>
      {items.map((item, i) => {
        const { term, body } = typeof item === 'string' ? { term: undefined, body: item } : item;
        return (
          <li className={styles.item} key={body}>
            {ordered ? (
              <span className={styles.number} aria-hidden="true">
                {i + 1}
              </span>
            ) : (
              <TickIcon className={styles.tick} />
            )}
            <span>
              {term && <strong>{term}</strong>} {body}
            </span>
          </li>
        );
      })}
    </List>
  );
}
