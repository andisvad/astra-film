import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActivePath = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-black text-white sticky top-0 z-50">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-14 lg:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="text-xl lg:text-2xl font-bold tracking-tight uppercase">
              ASTRA<br />FILM
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link 
              to="/" 
              className={`hover:text-[#C9302C] transition-colors ${isActivePath('/') ? 'text-[#C9302C]' : ''}`}
            >
              ACASA
            </Link>
            <Link 
              to="/festival" 
              className={`hover:text-[#C9302C] transition-colors ${isActivePath('/festival') ? 'text-[#C9302C]' : ''}`}
            >
              PROGRAM
            </Link>
            <Link 
              to="/editii-trecute" 
              className={`hover:text-[#C9302C] transition-colors ${isActivePath('/editii-trecute') ? 'text-[#C9302C]' : ''}`}
            >
              ARHIVĂ
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-2">
            <Link 
              to="/festival"
              className="bg-[#C9302C] hover:bg-[#A52824] text-white px-4 py-2 uppercase transition-colors"
            >
              ASTRA FILM FESTIVAL
            </Link>
            <Link 
              to="/junior"
              className="bg-[#F39200] hover:bg-[#D17F00] text-white px-4 py-2 uppercase transition-colors"
            >
              ASTRA FILM JUNIOR
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white/20">
            <nav className="flex flex-col gap-4">
              <Link 
                to="/" 
                className="hover:text-[#C9302C] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                ACASA
              </Link>
              <Link 
                to="/festival" 
                className="hover:text-[#C9302C] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                PROGRAM
              </Link>
              <Link 
                to="/editii-trecute" 
                className="hover:text-[#C9302C] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                ARHIVĂ
              </Link>
              <Link 
                to="/festival"
                className="bg-[#C9302C] text-white px-4 py-2 uppercase text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                ASTRA FILM FESTIVAL
              </Link>
              <Link 
                to="/junior"
                className="bg-[#F39200] text-white px-4 py-2 uppercase text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                ASTRA FILM JUNIOR
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
