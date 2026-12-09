import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext.jsx';
import Navigation from './Navigation.jsx';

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
    <div>
      <h1>Suburwa's Todo List</h1>
      <Navigation />
      {isAuthenticated && <button onClick={handleLogout}>Log Off</button>}
    </div>
  );
}

export default Header;