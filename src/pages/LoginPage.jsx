import { useNavigate, useLocation } from 'react-router-dom';
import AuthForm from '../components/auth/AuthForm';
import { login } from '../services/authService';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const handleLogin = async ({ email, password }) => {
    await login(email, password);
    navigate(from, { replace: true });
  };

  return (
    <div className="auth-page">
      <AuthForm mode="login" onSubmit={handleLogin} />
    </div>
  );
}
