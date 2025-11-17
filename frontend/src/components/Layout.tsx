import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiLogOut, FiUser, FiMoon, FiSun, FiGrid } from 'react-icons/fi';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { logout } from '../features/auth/authSlice';
import { useTheme } from '../contexts/ThemeContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);
  const { theme, toggleTheme } = useTheme();

  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <nav className="border-b border-border bg-card shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="flex items-center gap-2 text-xl font-bold text-card-foreground sm:text-2xl">
              <FiGrid className="text-primary-500" size={22} />
              Contact Center Dashboard
            </h1>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <div className="flex items-center text-muted-foreground">
                <FiUser className="mr-2" />
                <span className="text-sm sm:text-base truncate">{user?.name}</span>
              </div>

              <button
                onClick={toggleTheme}
                className="flex items-center justify-center rounded-lg border border-input bg-background px-3 py-2 text-sm transition-all hover:bg-accent hover:text-accent-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                {theme === 'light' ? <FiMoon size={18} /> : <FiSun size={18} />}
              </button>

              <button
                onClick={handleLogout}
                className="flex items-center justify-center rounded-lg border border-input bg-background px-4 py-2 text-sm transition-all hover:bg-accent hover:text-accent-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <FiLogOut className="mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;

