const linkedInUrl = 'https://www.linkedin.com/company/railor-eu/';

export default function App() {
  return (
    <main className="holding-page">
      <div className="holding-page__bg" aria-hidden="true">
        <img src="/bg-ring.svg" alt="" />
      </div>

      <section className="holding-page__content" aria-label="Railor coming soon">
        <header className="holding-page__brand-block">
          <img
            className="holding-page__logo"
            src="/railor-logo.svg"
            alt="Railor"
            width="412"
            height="73"
          />

          <p className="holding-page__eyebrow">
            Railor is a Global B2B Payments Fintech with Partnership Bank DNA — <br />
            built for ambitious businesses that move money across borders.
          </p>
        </header>

        <p className="holding-page__message">
          <span>Our website is on its way.</span>
          <span>
            In the meantime, follow us on{' '}
            <a href={linkedInUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>{' '}
            for updates.
          </span>
        </p>
      </section>
    </main>
  );
}
