import font from "../assets/font.png";

import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { usePageTransition } from "../context/PageTransitionContext";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/skills", label: "Skills" },
  { path: "/projects", label: "Projects" },
  { path: "/resume", label: "Resume" },
  { path: "/music", label: "Music" },
  { path: "/contact", label: "Contact" },
];

export function Navbar() {
  const location = useLocation();
  const { navigateTo } = usePageTransition();
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 50) {
        setVisible(true);
      } else if (currentY > lastScrollY) {
        setVisible(false); // scrolling down hide
      } else {
        setVisible(true); // scrolling up show
      }
      setLastScrollY(currentY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      } bg-gradient-to-b from-black/80 to-transparent`}
    >
      <div className="max-w-[1400px] mx-auto px-4 md:px-12 py-3 flex items-center justify-between">
        {/* Netflix style logo */}
        <Link to="/" data-magnetic className="flex items-center gap-1 group">
        <img src={font} alt="Divyanshu" className="h-8 md:h-10 object-contain" style={{width:'auto', maxWidth:'200px', height:'auto', marginTop:'-12%', marginBottom:"10px", marginLeft:"0"}}/>
          {/* Logo text variant removed */}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                data-magnetic
                onClick={(e) => {
                  if (location.pathname !== link.path) {
                    e.preventDefault();
                    navigateTo(link.path);
                  }
                }}
                className={`px-3 py-1.5 text-[13px] font-medium transition-all duration-300 hover:text-white ${
                  isActive ? "text-white font-bold" : "text-netflix-gray"
                }`}
              >
                {link.label}
                {isActive && (
                  <div className="h-[2px] bg-netflix-red mt-0.5 rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

         {/* Right side icons
        <div className="hidden md:flex items-center gap-4">
          <div className="w-8 h-8 rounded bg-netflix-red flex items-center justify-center text-white text-xs font-bold cursor-pointer hover:bg-netflix-red-light transition-colors">
            DJ
          </div> 
        </div> */}

        {/* Mobile Toggle */}
        <button
          data-magnetic
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-white p-2 cursor-pointer"
        >
          {mobileOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-netflix-black/98 border-t border-white/5 animate-slide-down">
          <div className="px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(e) => {
                    setMobileOpen(false);
                    if (location.pathname !== link.path) {
                      e.preventDefault();
                      navigateTo(link.path);
                    }
                  }}
                  className={`px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "text-white bg-netflix-red/10 border-l-2 border-netflix-red"
                      : "text-netflix-gray hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
