import React, { useState, useEffect, createContext, useContext } from 'react';
import { Stethoscope, User, Calendar, MessageSquare, Home, Menu, X } from 'lucide-react';

// --- Custom Router Implementation ---
const RouterContext = createContext<{ path: string }>({ path: '/' });

export const HashRouter = ({ children }: { children: React.ReactNode }) => {
  const [path, setPath] = useState(window.location.hash.slice(1) || '/');

  useEffect(() => {
    const handler = () => {
      setPath(window.location.hash.slice(1) || '/');
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  return (
    <RouterContext.Provider value={{ path }}>
      {children}
    </RouterContext.Provider>
  );
};

export const Routes = ({ children }: { children: React.ReactNode }) => {
  const { path } = useContext(RouterContext);
  const currentPath = path.split('?')[0];
  let selectedRoute: React.ReactNode = null;

  React.Children.forEach(children, (child) => {
    if (selectedRoute) return;
    if (!React.isValidElement(child)) return;
    
    const { path: routePath, element } = child.props as any;
    
    // Exact match
    if (routePath === currentPath) {
      selectedRoute = element;
      return;
    }

    // Parameter match (e.g., /doctor/:id)
    if (routePath.includes('/:')) {
      const regex = new RegExp('^' + routePath.replace(/:[a-zA-Z0-9]+/, '([^/]+)') + '$');
      if (regex.test(currentPath)) {
        selectedRoute = element;
      }
    }
  });

  return selectedRoute;
};

export const Route = ({ path, element }: { path: string, element: React.ReactNode }) => {
  return null;
};

export const Link = ({ to, children, className, onClick }: any) => {
  return (
    <a 
      href={`#${to}`} 
      className={className} 
      onClick={(e) => {
        if (onClick) onClick(e);
      }}
    >
      {children}
    </a>
  );
};

export const useLocation = () => {
  const { path } = useContext(RouterContext);
  return { pathname: path.split('?')[0], search: window.location.search };
};

export const useNavigate = () => {
  return (to: string) => {
    window.location.hash = to;
  };
};

export function useParams<T = any>(): T {
  const { path } = useContext(RouterContext);
  const pathname = path.split('?')[0];
  const parts = pathname.split('/');
  // Basic matching for /doctor/:id
  if (parts[1] === 'doctor' && parts[2]) {
    return { id: parts[2] } as any;
  }
  return {} as any;
}

export const useSearchParams = () => {
  const { path } = useContext(RouterContext);
  const searchStr = path.split('?')[1] || '';
  const params = new URLSearchParams(searchStr);
  
  const setSearchParams = (newParams: URLSearchParams) => {
    const pathname = path.split('?')[0];
    window.location.hash = `${pathname}?${newParams.toString()}`;
  };
  
  return [params, setSearchParams] as const;
};
// --- End Custom Router Implementation ---

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Hide layout elements on onboarding and login pages
  const isAuthPage = location.pathname === '/onboarding' || location.pathname === '/login';

  if (isAuthPage) {
    return <>{children}</>;
  }

  const isActive = (path: string) => location.pathname === path ? 'text-blue-600' : 'text-slate-500 hover:text-blue-600';

  const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => (
    <Link 
      to={to} 
      className={`flex flex-col items-center gap-1 text-xs md:text-sm font-medium transition-colors ${isActive(to)}`}
      onClick={() => setIsMobileMenuOpen(false)}
    >
      <Icon className="w-6 h-6" />
      <span>{label}</span>
    </Link>
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Stethoscope size={20} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-500">
              Hello Care
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8">
            <Link to="/" className={`text-sm font-medium ${location.pathname === '/' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'}`}>Asosiy</Link>
            <Link to="/doctors" className={`text-sm font-medium ${location.pathname === '/doctors' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'}`}>Shifokorlar</Link>
            <Link to="/ai-helper" className={`text-sm font-medium ${location.pathname === '/ai-helper' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'}`}>AI Yordamchi</Link>
            <Link to="/profile" className={`text-sm font-medium ${location.pathname === '/profile' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'}`}>Profil</Link>
          </nav>

          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 p-4 flex flex-col gap-4 fixed top-16 w-full z-40 shadow-lg animate-fade-in-down">
           <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-slate-700 font-medium">Asosiy</Link>
           <Link to="/doctors" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-slate-700 font-medium">Shifokorlar</Link>
           <Link to="/ai-helper" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-slate-700 font-medium">AI Yordamchi</Link>
           <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-slate-700 font-medium">Mening Profilim</Link>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow pb-20 md:pb-8">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 h-16 flex items-center justify-around z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <NavItem to="/" icon={Home} label="Asosiy" />
        <NavItem to="/doctors" icon={Stethoscope} label="Shifokor" />
        <NavItem to="/ai-helper" icon={MessageSquare} label="AI Chat" />
        <NavItem to="/profile" icon={Calendar} label="Qabullar" />
      </div>

      <footer className="hidden md:block bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>&copy; 2024 Hello Care. Barcha huquqlar himoyalangan.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;