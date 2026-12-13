import { Link } from 'react-router';
import styles from './NotFoundPage.module.css';

function NotFoundPage() {
  return (
    <div className={styles.container}>
      <h2 className={styles.code}>404</h2>
      <p className={styles.message}>The page you're looking for doesn't exist.</p>
      <div className={styles.links}>
        <Link to="/">Go Home</Link>
        <Link to="/about">About</Link>
        <Link to="/todos">Todos</Link>
      </div>
    </div>
  );
}

export default NotFoundPage;