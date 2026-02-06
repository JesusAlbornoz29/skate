import { Link, useNavigate } from 'react-router-dom';
import { Home, BookOpen, LayoutDashboard, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

export const Navigation = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    onLogout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const NavLink = ({ to, icon: Icon, children, onClick }) => (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-center gap-2 text-gray-400 hover:text-lime transition-colors text-sm font-bold uppercase tracking-widest"
      data-testid={`nav-link-${to.replace('/', '') || 'home'}`}
    >
      <Icon className="w-4 h-4" />
      {children}
    </Link>
  );

  return (
    <nav className="bg-[#121212]/90 backdrop-blur-md border-b border-[#333] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-3" data-testid="logo-link">
            <div className="w-10 h-10 bg-lime flex items-center justify-center font-anton text-2xl text-black">
              SK
            </div>
            <span className="font-anton text-xl text-lime tracking-wider">SKATE TRICKS</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" icon={Home}>Inicio</NavLink>
            <NavLink to="/catalog" icon={BookOpen}>Trucos</NavLink>
            {user && <NavLink to="/dashboard" icon={LayoutDashboard}>Mi Progreso</NavLink>}
            {user && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-400 hover:text-hotpink transition-colors text-sm font-bold uppercase tracking-widest"
                data-testid="logout-button"
              >
                <LogOut className="w-4 h-4" />
                Salir
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white"
            data-testid="mobile-menu-button"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-[#333]">
            <NavLink to="/" icon={Home} onClick={() => setMobileMenuOpen(false)}>Inicio</NavLink>
            <NavLink to="/catalog" icon={BookOpen} onClick={() => setMobileMenuOpen(false)}>Trucos</NavLink>
            {user && <NavLink to="/dashboard" icon={LayoutDashboard} onClick={() => setMobileMenuOpen(false)}>Mi Progreso</NavLink>}
            {user && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-400 hover:text-hotpink transition-colors text-sm font-bold uppercase tracking-widest w-full"
                data-testid="mobile-logout-button"
              >
                <LogOut className="w-4 h-4" />
                Salir
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};