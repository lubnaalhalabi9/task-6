import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import type { NavLinkProps } from '../interfaces';

const Links: React.FC<NavLinkProps> = ({ to, label, onClick }) => {
  const location = useLocation();
  const { theme } = useSelector((state: RootState) => state.ui);
  const isActive = location.pathname === to || location.hash === to;

  return (
    <Link
      to={to}
      onClick={onClick}
      className={`transition-colors px-3 py-2 rounded-lg ${
        isActive
          ? `font-bold ${theme === 'dark' ? 'text-white' : 'text-[#1A1A1A]'}`
          : theme === 'dark' ? 'text-white' : 'text-[#1A1A1A]'
      }`}
    >
      {label}
    </Link>
  );
};

export default Links;