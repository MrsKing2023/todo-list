import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext.jsx';
import Navigation from './Navigation.jsx';
import styles from './Header.module.css';

function Header() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    const result = await logout();
    if (result.success) {
      navigate('/login');
    }
  }

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Suburwa's Todo List</h1>
      <Navigation />
      {isAuthenticated && (
        <button className={styles.logoutButton} onClick={handleLogout}>
          Log Off
        </button>
      )}
    </header>
  );
}

export default Header;