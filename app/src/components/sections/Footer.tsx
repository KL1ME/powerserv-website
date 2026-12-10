import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Linkedin,
  ArrowUp,
  FileCheck,
} from 'lucide-react';

const officeAddresses = [
  {
    label: 'Registered office address',
    href: 'https://maps.app.goo.gl/aeYN2DAvD5uYz8QZ9',
    lines: ['Ploutarchou 35', 'Dafni 172 35, Attiki, Greece'],
  },
  {
    label: 'Branch office address',
    href: 'https://maps.app.goo.gl/UArLfS9oCFDtmp8e9',
    lines: ['39 Kanari str, Dafni', 'PO 172 35, Attiki, Greece'],
  },
];

const base = import.meta.env.BASE_URL;

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const linkClass = 'text-left text-[14px] text-[var(--ink-2)] hover:text-[var(--ink)] transition-colors duration-200';
  const headClass = 'text-label text-[var(--ink-3)] mb-5';
  const iconClass = 'w-4 h-4 text-[var(--ink-3)] flex-shrink-0';

  return (
    <footer id="contact" className="border-t border-[var(--rule)] text-[var(--ink)]" role="contentinfo">
      <div className="container-wide pt-16 md:pt-20 pb-14">
        <div className="grid md:grid-cols-[1fr_1fr] gap-12">
          <div>
            <span className="logo-plate mb-6"><img src={`${base}assets/logo-full.png`} alt="PowerServ Engineering Company" className="h-12 w-auto" /></span>
            <p className="text-[14px] text-[var(--ink-2)] leading-relaxed mb-6 max-w-[34ch]">
              Integrated engineering solutions for the marine, energy, and industrial sectors. From concept to commissioning.
            </p>
            <a
              href="https://www.linkedin.com/company/powerservhellas/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-grid place-items-center w-9 h-9 border border-[var(--rule)] text-[var(--ink-2)] hover:bg-white/10 hover:text-[var(--ink)] transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" strokeWidth={1.6} />
            </a>
          </div>

          <div>
            <h3 className={headClass}>Contact</h3>
            <ul className="space-y-4">
              {officeAddresses.map((office) => (
                <li key={office.href} className="flex items-start gap-3">
                  <MapPin className={`${iconClass} mt-0.5`} strokeWidth={1.6} />
                  <a
                    href={office.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group text-[14px] leading-relaxed text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
                    aria-label={`Open ${office.label} in Google Maps`}
                  >
                    <span className="block text-label text-[var(--ink-3)] group-hover:text-[var(--ink)] transition-colors">
                      {office.label}
                    </span>
                    {office.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Phone className={iconClass} strokeWidth={1.6} />
                <a href="tel:+302107104824" className={linkClass}>210 71 04 824</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className={iconClass} strokeWidth={1.6} />
                <a href="mailto:info@powerserv.gr" className={linkClass}>info@powerserv.gr</a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className={iconClass} strokeWidth={1.6} />
                <a href="https://www.powerserv.gr" className={linkClass}>www.powerserv.gr</a>
              </li>
              <li className="flex items-center gap-3">
                <FileCheck className={iconClass} strokeWidth={1.6} />
                <a
                  href="https://publicity.businessportal.gr/company/129532901000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  ΓΕΜΗ Registry
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--rule-soft)]">
        <div className="container-wide py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-label text-[var(--ink-3)]">
            &copy; {new Date().getFullYear()} PowerServ PCC · Piraeus, Greece
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-label text-[var(--ink-3)] hover:text-[var(--ink)] transition-colors"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </footer>
  );
}
