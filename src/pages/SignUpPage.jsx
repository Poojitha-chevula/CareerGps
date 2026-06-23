import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/auth/AuthForm';
import { signUp } from '../services/authService';

export default function SignUpPage() {
  const navigate = useNavigate();

  const handleSignUp = async ({ email, password, displayName }) => {
    await signUp(email, password, displayName);
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className="auth-page">
      <AuthForm mode="signup" onSubmit={handleSignUp} />
    </div>
  );
}
