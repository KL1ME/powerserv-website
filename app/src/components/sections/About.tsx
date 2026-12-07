import { Link } from 'react-router-dom';

const figures = [
  { value: '160+', label: 'Assignments since 2022' },
  { value: '60+', label: 'Ballast water treatment projects' },
  { value: '35 MW', label: 'Biomass capacity installed' },
  { value: '20+', label: 'Active clients' },
];

const services = [
  'Budget estimation and feasibility',
  'Mechanical, electrical and automation studies',
  'Technical design, layouts and 3D models',
  'Site supervision and as-built surveys',
  'Project scheduling and coordination',
  'Consulting and design review',
];

export default function About() {
  return (
    <section id="about" className="py-28 md:py-40" aria-labelledby="about-heading">
      <div className="container-wide">
        <p className="text-label text-[var(--ink-3)] mb-6 reveal">About PowerServ</p>
        <h2 id="about-heading" className="text-h1 max-w-[18ch] mb-20 md:mb-28 reveal">
          A multidisciplinary engineering team, from first study to handover.
        </h2>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14 mb-28 md:mb-36">
          {figures.map((item, i) => (
            <div key={item.label} className={`reveal delay-${(i + 1) * 100} flex flex-col`}>
              <dt className="order-2 text-[14px] text-[var(--ink-3)] mt-3 max-w-[20ch]">{item.label}</dt>
              <dd className="text-[2.6rem] md:text-[3.6rem] font-light tracking-[-0.04em] leading-none tabular-nums">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
          <div className="reveal">
            <h3 className="text-h3 mb-4">Services</h3>
            <p className="text-[15px] text-[var(--ink-3)] max-w-[34ch] mb-6">
              In-house studies and supervision for marine, energy and industrial projects.
            </p>
            <Link to="/team" className="text-link text-[14px] text-[var(--ink-2)]">
              Meet the team
            </Link>
          </div>
          <ul className="reveal sm:columns-2 gap-10">
            {services.map((service) => (
              <li
                key={service}
                className="break-inside-avoid py-4 border-t border-[var(--rule)] text-[16px] text-[var(--ink-2)]"
              >
                {service}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
