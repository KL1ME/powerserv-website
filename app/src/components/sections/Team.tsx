import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { scrollToHomeSection } from '@/lib/sectionNavigation';
import SectionHeader from './SectionHeader';

const base = import.meta.env.BASE_URL;

const team = [
  {
    name: 'Vassilios Mastrogiannis',
    role: 'Mechanical Engineer',
    education: 'MSc, NTUA',
    file: 'CV_Mastrogiannis_Vassilios.pdf',
  },
  {
    name: 'Dimitris Georgakis',
    role: 'Electrical & Mechanical Engineer',
    education: 'MSc, NTUA',
    file: 'CV_Georgakis_Dimitris.pdf',
  },
  {
    name: 'Giorgos Dimopoulos',
    role: 'Electrical & Mechanical Engineer',
    education: 'Electrical & Computer Engineering',
    file: 'CV_Dimopoulos_Giorgos.pdf',
  },
  {
    name: 'Ilias Klimentidis',
    role: 'Electrical Engineer',
    education: 'University of Patras',
    file: 'CV_Klimentidis_Ilias.pdf',
  },
];

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('');
}

export default function Team() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      <section className="pt-[124px] md:pt-[140px] pb-20 md:pb-28">
        <div className="container-wide">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[14px] text-[var(--ink-2)] hover:text-[var(--ink)] transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
            Back to home
          </Link>

          <SectionHeader
            level="h1"
            label="Our people"
            title="Meet the team"
            intro="A multidisciplinary team of experienced engineers with decades of expertise across energy, marine, industrial, and infrastructure sectors."
          />

          <ol className="rule-grid sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <li key={member.name} className={`reveal delay-${(i + 1) * 100} flex flex-col p-6 md:p-7`}>
                <div className="flex items-start justify-between mb-10">
                  <span
                    className="grid place-items-center w-12 h-12 rounded-full border border-[var(--rule)] text-[15px] font-normal tracking-[0.04em] text-[var(--ink-2)]"
                    aria-hidden="true"
                  >
                    {initials(member.name)}
                  </span>
                </div>

                <h3 className="text-[19px] font-normal text-[var(--ink)] leading-snug mb-1">{member.name}</h3>
                <p className="text-[14px] text-[var(--ink-2)] mb-1">{member.role}</p>
                <p className="text-[13px] text-[var(--ink-3)] mb-8">{member.education}</p>

                <a
                  href={`${base}assets/cvs/${member.file}`}
                  download
                  className="btn btn-sm btn-outline-dark mt-auto w-full"
                  aria-label={`Download CV of ${member.name}`}
                >
                  <Download className="w-4 h-4" strokeWidth={1.6} />
                  Download CV
                </a>
              </li>
            ))}
          </ol>

          <div className="reveal mt-16 border-t border-[var(--rule)] pt-10 grid lg:grid-cols-[minmax(0,1fr)_auto] gap-8 items-end">
            <div className="max-w-xl">
              <h2 className="text-h2 mb-4">Work with us</h2>
              <p className="text-body text-[var(--ink-2)]">
                Looking for experienced engineering partners for your next project? Get in touch with our team.
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToHomeSection('contact', location.pathname, navigate)}
              className="btn btn-md btn-primary justify-self-start"
            >
              Get in touch
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
