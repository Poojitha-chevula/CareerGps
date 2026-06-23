import Navbar from './Navbar';

export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard-layout">
      <Navbar variant="dashboard" />
      <main className="dashboard-main">{children}</main>
    </div>
  );
}
