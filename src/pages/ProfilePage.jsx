import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import styles from './ProfilePage.module.css';

function ProfilePage() {
  const { email, token } = useAuth();
  const [todoStats, setTodoStats] = useState({ total: 0, completed: 0, active: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchTodoStats() {
      if (!token) return;

      try {
        setLoading(true);
        setError('');

        const options = {
          method: 'GET',
          headers: { 'X-CSRF-TOKEN': token },
          credentials: 'include',
        };

        const response = await fetch('/api/tasks', options);

        if (response.status === 401) {
          throw new Error('Unauthorized');
        }

        if (!response.ok) {
          throw new Error('Failed to fetch todos');
        }

        const todos = await response.json();

        const total = todos.tasks.length;
        const completed = todos.tasks.filter((todo) => todo.isCompleted).length;
        const active = total - completed;

        setTodoStats({ total, completed, active });
      } catch (err) {
        setError('Unable to load statistics right now.');
      } finally {
        setLoading(false);
      }
    }

    fetchTodoStats();
  }, [token]);

  const completionPercentage =
    todoStats.total > 0
      ? Math.round((todoStats.completed / todoStats.total) * 100)
      : 0;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Profile</h2>
        <p>Email: {email}</p>
        <p>Status: Logged in</p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.subheading}>Todo Statistics</h3>
        {loading && <p className={styles.loading}>Loading statistics...</p>}
        {error && <p className={styles.error}>{error}</p>}
        {!loading && !error && (
          <div>
            <div className={styles.statsGrid}>
              <div className={styles.statBox}>
                <div className={styles.statValue}>{todoStats.total}</div>
                <div className={styles.statLabel}>Total</div>
              </div>
              <div className={styles.statBox}>
                <div className={styles.statValue}>{todoStats.completed}</div>
                <div className={styles.statLabel}>Completed</div>
              </div>
              <div className={styles.statBox}>
                <div className={styles.statValue}>{todoStats.active}</div>
                <div className={styles.statLabel}>Active</div>
              </div>
            </div>
            {todoStats.total > 0 && (
              <div>
                <p>Completion: {completionPercentage}%</p>
                <div className={styles.progressTrack}>
                  <div
                    className={styles.progressFill}
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfilePage;