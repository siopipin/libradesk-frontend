import styles from './Panel.module.css';

/**
 * Panel generik — menerima props + children (komposisi UI).
 */
function Panel({ title, children }) {
  return (
    <section className={styles.panel}>
      {title ? <h2 className={styles.title}>{title}</h2> : null}
      <div className={styles.body}>{children}</div>
    </section>
  );
}

export default Panel;
