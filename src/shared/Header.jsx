import { useAuth } from '../contexts/AuthContext.jsx';

function Header() {
  const { isAuthenticated, logout } = useAuth();

  async function handleLogout() {
    await logout();
  }

  return (
    <div>
      <h1>Suburwa's Todo List</h1>
      {isAuthenticated && <button onClick={handleLogout}>Log Off</button>}
    </div>
  );
}

export default Header;