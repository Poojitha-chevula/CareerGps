import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { logout } from '../../services/authService';

export default function Navbar({ variant = 'landing' }) {
  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <nav className={`navbar navbar--${variant}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🧭</span>
          <span className="brand-text">
            Career<span className="brand-highlight">GPS</span>
          </span>
        </Link>

        <div className="navbar-links">
          {variant === 'landing' ? (
            <>
              <a href="#features" className="nav-link">Features</a>
              <a href="#how-it-works" className="nav-link">How It Works</a>
              {user ? (
                <Link to="/dashboard" className="btn btn-primary btn-sm">Dashboard</Link>
              ) : (
                <>
                  <Link to="/login" className="nav-link">Login</Link>
                  <Link to="/signup" className="btn btn-primary btn-sm">Get Started</Link>
                </>
              )}
            </>
          ) : (
            <>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <Link to="/history" className="nav-link">History</Link>
              <span className="nav-user">{user?.displayName || user?.email}</span>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
