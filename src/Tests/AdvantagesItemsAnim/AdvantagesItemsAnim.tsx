import styles from "./styles.module.scss";

interface Advantage {
  id: number;
  title: string;
  description: string;
}

const advantages: Advantage[] = [
  {
    id: 1,
    title: 'Performance',
    description: 'Optimized solutions and clean code.'
  },
  {
    id: 2,
    title: 'Accessibility',
    description: 'Accessible interfaces for everyone.'
  },
  {
    id: 3,
    title: 'Responsive Design',
    description: 'Consistent experience across devices.'
  },
  {
    id: 4,
    title: 'Clean Architecture',
    description: 'Scalable and maintainable applications.'
  }
];

function AdvantagesItemsAnim() {


  return (
    <section className={styles.advantages}>
      <div className={styles.advantages__list}>
        {advantages.map((item) => (
          <article
            key={item.id}
            className={styles.advantages__item}
          >
            <span className={styles.advantages__number}>
              {String(item.id).padStart(2, '0')}
            </span>

            <div className={styles.advantages__box}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AdvantagesItemsAnim;