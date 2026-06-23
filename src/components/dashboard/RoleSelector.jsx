import Card from '../common/Card';
import { TARGET_ROLES } from '../../utils/mockData';

export default function RoleSelector({ selectedRole, onRoleChange }) {
  const roleIcons = {
    'Data Scientist': '🔬',
    'Data Analyst': '📊',
    'ML Engineer': '🤖',
    'Software Engineer': '💻',
    'Data Engineer': '⚙️',
  };

  return (
    <Card title="Target Role" subtitle="Select your career destination" icon="🎯">
      <div className="role-grid">
        {TARGET_ROLES.map((role) => (
          <button
            key={role}
            type="button"
            className={`role-card ${selectedRole === role ? 'role-card--selected' : ''}`}
            onClick={() => onRoleChange(role)}
          >
            <span className="role-icon">{roleIcons[role]}</span>
            <span className="role-name">{role}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}
