export default function CTA() {
  return (
    <section className="pb-28 md:pb-40" aria-label="Call to action">
      <div className="container-wide">
        <div className="border-t border-[var(--rule)] pt-20 md:pt-28">
          <h2 className="text-display max-w-[14ch] mb-12 reveal">Have a project in mind?</h2>
          <div className="reveal flex flex-wrap items-center gap-x-10 gap-y-6">
            <a href="mailto:info@powerserv.gr" className="text-link text-[20px] md:text-[24px] font-light text-[var(--ink)]">
              info@powerserv.gr
            </a>
            <a href="tel:+302107104824" className="text-link text-[20px] md:text-[24px] font-light text-[var(--ink)]">
              +30 210 71 04 824
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
