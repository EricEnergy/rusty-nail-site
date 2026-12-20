import { useEffect, useState } from 'react';
import { BAR, HOURS, WEEKLY_LINEUP, OFFERINGS, STAFF } from './data.js';

function useHashRoute() {
  const [route, setRoute] = useState(() => window.location.hash.replace('#', '') || '/');
  useEffect(() => {
    const onChange = () => {
      setRoute(window.location.hash.replace('#', '') || '/');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

function HoursCard() {
  return (
    <div className="card">
      <h3>Hours</h3>
      <ul className="hours-list">
        {HOURS.map((h) => (
          <li key={h.day}>
            <span>{h.day}</span>
            <strong>{h.time}</strong>
          </li>
        ))}
      </ul>
      <p className="note">Happy hour open–7 PM daily · 21+ · 🐾 Dog friendly until 7 PM</p>
    </div>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Hermitage, Tennessee · 21+</p>
        <h1 className="sr-only">The Rusty Nail</h1>
        <img className="hero-logo" src="staff/IMG_1332.jpeg" alt="The Rusty Nail — Nashville, TN logo" />
        <p className="hero-sub">
          Your neighborhood bar &amp; grill — tiki bar out back, sand volleyball,
          live music, karaoke, and wings worth driving for.
        </p>
        <div className="hero-actions">
          <a className="btn btn-dark" href="#/contact">Find Us</a>
          <a className="btn btn-light" href={BAR.phoneHref}>Call {BAR.phoneDisplay}</a>
        </div>
      </section>

      <section className="ig-banner">
        <h2>Karaoke &amp; Live Bands All Week</h2>
        <p>
          We've got karaoke and live bands throughout the week — the lineup
          changes, so check our Instagram for who's on and when.
        </p>
        <a className="btn btn-dark" href={BAR.instagramUrl} target="_blank" rel="noreferrer">
          {BAR.instagramHandle} on Instagram →
        </a>
      </section>

      <section className="section">
        <h2>Welcome to the Nail</h2>
        <div className="card prose">
          <p>
            The Rusty Nail is a locally owned bar &amp; grill in the heart of Hermitage —
            the kind of place where the staff learns your name and your usual.
            Inside you'll find big-screen TVs, pool, and a kitchen turning out wings
            and the Rusty Nail burger. Outside, when the weather cooperates, there's
            a tiki bar and a regulation sand volleyball court.
          </p>
          <p>
            Come for trivia and poker during the week, and karaoke and live bands
            throughout the week — check{' '}
            <a href={BAR.instagramUrl} target="_blank" rel="noreferrer">
              our Instagram ({BAR.instagramHandle})
            </a>{' '}
            for who's on. Either way, come as you are — that's the whole point.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>What We've Got</h2>
        <div className="grid">
          {OFFERINGS.map((o) => (
            <article className="card" key={o.title}>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section two-col">
        <div>
          <h2>The Weekly Lineup</h2>
          <div className="card">
            <ul className="lineup-list">
              {WEEKLY_LINEUP.map((d) => (
                <li key={d.day}>
                  <strong>{d.day}</strong>
                  <span>{d.what}</span>
                </li>
              ))}
            </ul>
            <p className="note">
              Volleyball leagues run weekday evenings (Mon–Thu) in the warmer months —
              sand 4s and 6s. Specials subject to change. For the current karaoke and
              live-band schedule, see{' '}
              <a href={BAR.instagramUrl} target="_blank" rel="noreferrer">
                {BAR.instagramHandle} on Instagram
              </a>.
            </p>
          </div>
        </div>
        <div>
          <h2>When We're Open</h2>
          <HoursCard />
        </div>
      </section>
    </>
  );
}

function Staff() {
  return (
    <section className="section">
      <h2>Meet the Staff</h2>
      <p className="lede">
        The friendly faces behind the bar — photos coming soon, initials for now.
      </p>
      <div className="grid staff-grid">
        {STAFF.map((s) => (
          <article className="card staff-card" key={s.name}>
            {s.photo ? (
              <img className="staff-photo" src={s.photo} alt={`${s.name}, ${s.role}`} />
            ) : (
              <div className="avatar" role="img" aria-label={`Placeholder photo for ${s.name}`}>
                {s.initials}
              </div>
            )}
            <h3>{s.name}</h3>
            <p className="role">{s.role}</p>
            <p>{s.blurb}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="section">
      <h2>Contact Us</h2>
      <div className="two-col">
        <div>
          <div className="card prose">
            <h3>Come See Us</h3>
            <p><strong>{BAR.name} Bar &amp; Grill</strong><br />{BAR.address}</p>
            <p>Phone: <a href={BAR.phoneHref}>{BAR.phoneDisplay}</a></p>
            <p>
              <a href={BAR.mapsUrl} target="_blank" rel="noreferrer">
                Open in Google Maps →
              </a>
            </p>
            <p>
              Instagram:{' '}
              <a href={BAR.instagramUrl} target="_blank" rel="noreferrer">
                {BAR.instagramHandle}
              </a>{' '}
              — karaoke &amp; live-band schedule, specials, and what's on tonight.
            </p>
            <p className="note">21+ · Locally owned · Capacity ~185</p>
          </div>
          <HoursCard />
          <div className="card prose">
            <h3>Volleyball Leagues &amp; Private Events</h3>
            <p>
              Want in on a sand volleyball league (4s or 6s, weekday evenings in
              season), or planning a party, reunion, or company get-together?
              Give us a call at <a href={BAR.phoneHref}>{BAR.phoneDisplay}</a> or
              send a note with the form and we'll get back to you.
            </p>
          </div>
        </div>
        <div>
          <div className="card">
            <h3>Send a Message</h3>
            {sent ? (
              <p className="prose">
                Thanks — this form is a front-end placeholder for now, so nothing
                was actually sent. For anything time-sensitive, call us at{' '}
                <a href={BAR.phoneHref}>{BAR.phoneDisplay}</a>.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <label>
                  Your name
                  <input required name="name" autoComplete="name" />
                </label>
                <label>
                  Email or phone
                  <input required name="contact" autoComplete="email" />
                </label>
                <label>
                  What's this about?
                  <select name="topic" defaultValue="general">
                    <option value="general">General question</option>
                    <option value="volleyball">Volleyball league</option>
                    <option value="event">Private event</option>
                    <option value="music">Booking a band / DJ</option>
                  </select>
                </label>
                <label>
                  Message
                  <textarea required name="message" rows={5} />
                </label>
                <button className="btn btn-dark" type="submit">Send</button>
                <p className="note">
                  Placeholder form — needs email wiring (e.g. Formspree) before launch.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const route = useHashRoute();
  const page = route.startsWith('/staff') ? 'staff' : route.startsWith('/contact') ? 'contact' : 'home';

  return (
    <div className="site">
      <header className="site-header">
        <a className="brand" href="#/" aria-label="The Rusty Nail — home">
          <img className="brand-logo" src="staff/IMG_1332.jpeg" alt="The Rusty Nail logo" />
          <span className="brand-text">
            <span className="sr-only">The Rusty Nail</span>
            <span className="brand-sub">Bar &amp; Grill · Hermitage, TN</span>
          </span>
        </a>
        <nav>
          <a href="#/" className={page === 'home' ? 'active' : ''}>Home</a>
          <a href="#/staff" className={page === 'staff' ? 'active' : ''}>Staff</a>
          <a href="#/contact" className={page === 'contact' ? 'active' : ''}>Contact Us</a>
        </nav>
      </header>

      <main>
        {page === 'staff' ? <Staff /> : page === 'contact' ? <Contact /> : <Home />}
      </main>

      <footer className="site-footer">
        <p><strong>{BAR.name}</strong> · {BAR.address}</p>
        <p>
          <a href={BAR.phoneHref}>{BAR.phoneDisplay}</a> ·{' '}
          <a href={BAR.instagramUrl} target="_blank" rel="noreferrer">
            Instagram {BAR.instagramHandle}
          </a>{' '}
          · 21+ · Please drink responsibly
        </p>
      </footer>
    </div>
  );
}
