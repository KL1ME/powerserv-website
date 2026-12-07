import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { scrollToHomeSection } from '@/lib/sectionNavigation';

const base = import.meta.env.BASE_URL;

type NavLink =
  | { name: string; sectionId: string; isRoute?: false }
  | { name: string; href: string; isRoute: true };

const navLinks: NavLink[] = [
  { name: 'Sectors', sectionId: 'sectors' },
  { name: 'About', sectionId: 'about' },
  { name: 'Projects', href: '/projects', isRoute: true },
  { name: 'Team', href: '/team', isRoute: true },
  { name: 'Contact', sectionId: 'contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    scrollToHomeSection(sectionId, location.pathname, navigate);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const linkClass = 'nav-link text-[14px] text-[var(--ink-2)] hover:text-[var(--ink)] transition-colors';
  const solid = isScrolled || location.pathname !== '/';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[68px] transition-[background-color,border-color] duration-300 border-b ${
          solid ? 'bg-[color-mix(in_srgb,var(--paper)_78%,transparent)] backdrop-blur-md border-[var(--rule-soft)]' : 'bg-transparent border-transparent'
        }`}
        role="banner"
      >
        <div className="container-wide h-full flex items-center justify-between gap-6">
          <Link to="/" className="flex shrink-0 items-center" aria-label="PowerServ - Home">
            <span className="logo-plate"><img src={`${base}assets/logo-full.png`} alt="PowerServ Engineering Company" className="h-9 sm:h-11 w-auto" /></span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) =>
              link.isRoute ? (
                <Link key={link.name} to={link.href} className={linkClass}>{link.name}</Link>
              ) : (
                <button key={link.name} type="button" className={linkClass} onClick={() => handleSectionClick(link.sectionId)}>
                  {link.name}
                </button>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <button
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu className="w-5 h-5 text-[var(--ink)]" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[999] bg-[var(--paper)] flex flex-col" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="h-[68px] flex items-center justify-between px-5 sm:px-8 border-b border-[var(--rule)]">
            <Link to="/" className="flex items-center" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="logo-plate"><img src={`${base}assets/logo-full.png`} alt="PowerServ" className="h-9 w-auto" /></span>
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center"
              aria-label="Close menu"
            >
              <X className="w-5 h-5 text-[var(--ink)]" strokeWidth={1.6} />
            </button>
          </div>
          <div className="flex flex-col px-5 sm:px-8 pt-6">
            {navLinks.map((link) => {
              const content = link.name;
              const cls = 'text-left text-3xl font-light tracking-[-0.02em] text-[var(--ink)] py-4 border-b border-[var(--rule-soft)]';
              return link.isRoute ? (
                <Link key={link.name} to={link.href} className={cls} onClick={() => setIsMobileMenuOpen(false)}>{content}</Link>
              ) : (
                <button type="button" key={link.name} className={cls} onClick={() => handleSectionClick(link.sectionId)}>{content}</button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
