import styles from './FormControls.module.css';

function FilterInput({ filterTerm, onFilterChange }) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor="filterInput">
        Search todos:
      </label>
      <input
        className={styles.input}
        id="filterInput"
        type="text"
        value={filterTerm}
        onChange={(e) => onFilterChange(e.target.value)}
        placeholder="Search by title..."
        maxLength={200}
      />
    </div>
  );
}

export default FilterInput;