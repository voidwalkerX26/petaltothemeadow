const { useState, useEffect, useRef, useMemo } = React;

/* ---------------- Navigation ---------------- */
const Nav = ({ onNav }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = ['Work', 'Services', 'Journal', 'Contact'];
  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner">
        <a className="nav__mark" href="#top" onClick={(e) => { e.preventDefault(); onNav('top'); }}>
          <span className="nav__mark-glyph">✽</span>
          <span className="nav__mark-text">
            <span>Petal to the</span>
            <span>Meadow</span>
          </span>
        </a>
        <nav className="nav__links">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={(e) => { e.preventDefault(); onNav(l.toLowerCase()); }}>
              {l}
            </a>
          ))}
        </nav>
        <a className="nav__cta" href="#contact" onClick={(e) => { e.preventDefault(); onNav('contact'); }}>
          Inquire <span aria-hidden>→</span>
        </a>
        <button className="nav__burger" aria-label="Menu" onClick={() => setMenuOpen((v) => !v)}>
          <span /><span /><span />
        </button>
      </div>
      {menuOpen && (
        <div className="nav__mobile" onClick={() => setMenuOpen(false)}>
          {links.concat('Inquire').map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => onNav(l.toLowerCase())}>{l}</a>
          ))}
        </div>
      )}
    </header>
  );
};

/* ---------------- Hero ---------------- */
const Hero = () => {
  return (
    <section className="hero" id="top">
      <div className="hero__grid">
        <div className="hero__eyebrow">
          <span className="dot" /> Costa Mesa, California — Est. A decade in bloom
        </div>
        <h1 className="hero__title">
          Flowers, <em>gathered</em><br />
          with intention —<br />
          <span className="hero__title-soft">rooms that remember</span><br />
          the garden they came from.
        </h1>
        <div className="hero__meta">
          <div>
            <div className="label">Studio</div>
            <div className="value">Henry Tieu &<br />a small team of hands</div>
          </div>
          <div>
            <div className="label">Practice</div>
            <div className="value">Weddings, installations,<br />everyday bouquets</div>
          </div>
          <div>
            <div className="label">Booking</div>
            <div className="value">Spring &amp; Summer '26<br />now taking inquiries</div>
          </div>
        </div>
        <div className="hero__image hero__image--lg">
          <Placeholder label="hero — bridal table, spring" ratio="hero" tone={0.7} />
        </div>
        <div className="hero__image hero__image--sm">
          <Placeholder label="garden rose — study 04" ratio="portrait" tone={0.5} />
        </div>
        <div className="hero__scroll">
          <span>scroll</span>
          <span className="hero__scroll-line" />
        </div>
      </div>
    </section>
  );
};

/* ---------------- Marquee strip ---------------- */
const Marquee = () => {
  const items = [
    'Weddings', '✽', 'Installations', '✽', 'Bouquets', '✽', 'Seasonal Decor',
    '✽', 'Workshops', '✽', 'Corporate', '✽', 'Events', '✽',
  ];
  return (
    <div className="marquee">
      <div className="marquee__track">
        {Array.from({ length: 3 }).flatMap((_, i) =>
          items.map((t, j) => (
            <span key={`${i}-${j}`} className={t === '✽' ? 'marquee__star' : 'marquee__word'}>{t}</span>
          ))
        )}
      </div>
    </div>
  );
};

/* ---------------- About ---------------- */
const About = () => (
  <section className="about" id="about">
    <div className="about__grid">
      <div className="about__eyebrow">— 01 &nbsp; The Studio</div>
      <div className="about__body">
        <p className="about__lead">
          Petal to the Meadow is a small floral &amp; decor studio working out of Costa Mesa.
          We build rooms that feel a little like walking into a garden at dusk — quiet,
          overgrown in the right places, loose where it counts.
        </p>
        <p>
          Every arrangement is cut, conditioned and styled by hand. We favor seasonal
          stems from local growers, textured foliage, and a palette that leans toward
          the meadow rather than the showroom.
        </p>
        <div className="about__stats">
          <div><strong>220+</strong><span>weddings styled</span></div>
          <div><strong>11 yrs</strong><span>in practice</span></div>
          <div><strong>48</strong><span>grower partners</span></div>
        </div>
      </div>
      <figure className="about__portrait">
        <Placeholder label="studio — henry at the bench" ratio="tall" tone={0.6} />
        <figcaption>Henry Tieu, founder &amp; lead designer</figcaption>
      </figure>
    </div>
  </section>
);

/* ---------------- Services ---------------- */
const Services = () => {
  const [active, setActive] = useState(0);
  const items = [
    {
      id: 'weddings',
      title: 'Weddings & Events',
      lede: 'Full-service florals from ceremony to last dance.',
      body: 'Bridal party, ceremony installs, reception tables, rentals, and breakdown. We work with 18–22 couples a season to keep every wedding our studio\'s sole focus for the week of.',
      from: 'from $6,800',
      meta: '3–6 month lead time',
    },
    {
      id: 'installations',
      title: 'Corporate Installations',
      lede: 'Living sculpture for lobbies, launches, and flagships.',
      body: 'Permanent dried arrangements and fresh seasonal refreshes for brands, hotels, and showrooms. We install overnight and maintain on a weekly or monthly cadence.',
      from: 'from $2,400 / install',
      meta: 'Southern California + on request',
    },
    {
      id: 'bouquets',
      title: 'Everyday Bouquets',
      lede: 'A small stem of the week, delivered Thursdays.',
      body: 'A rotating subscription of seasonal hand-tied bouquets, cut that morning. Pause anytime. Gift a friend with a note.',
      from: 'from $48 / week',
      meta: 'Orange County delivery',
    },
    {
      id: 'seasonal',
      title: 'Seasonal Decor',
      lede: 'Homes dressed for the turn of the year.',
      body: 'Wreaths, mantles, tablescapes, and front-door moments for the holidays and quieter seasons alike. Installed and taken down on your schedule.',
      from: 'from $1,200',
      meta: 'Oct–Jan & on request',
    },
    {
      id: 'workshops',
      title: 'Workshops & Classes',
      lede: 'Eight seats, one long table, three hours.',
      body: 'Small-group workshops in arrangement, wreath-making, and ikebana-inflected design. Wine, a take-home arrangement, and more flowers than you\'ll know what to do with.',
      from: '$145 / seat',
      meta: 'Monthly — see Journal',
    },
  ];
  return (
    <section className="services" id="services">
      <div className="section-head">
        <div className="section-head__eyebrow">— 02 &nbsp; Services</div>
        <h2 className="section-head__title">What we do, in <em>five</em> shapes.</h2>
      </div>
      <div className="services__table">
        {items.map((s, i) => (
          <button
            key={s.id}
            className={`service-row ${active === i ? 'service-row--active' : ''}`}
            onClick={() => setActive(active === i ? -1 : i)}
          >
            <div className="service-row__num">0{i + 1}</div>
            <div className="service-row__title">
              <h3>{s.title}</h3>
              <p>{s.lede}</p>
            </div>
            <div className="service-row__price">{s.from}</div>
            <div className="service-row__chev" aria-hidden>{active === i ? '–' : '+'}</div>
            <div className="service-row__body" aria-hidden={active !== i}>
              <div className="service-row__body-inner">
                <p>{s.body}</p>
                <div className="service-row__meta">
                  <span>{s.meta}</span>
                  <a href="#contact">Inquire about {s.title.toLowerCase()} →</a>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

/* ---------------- Gallery ---------------- */
const GALLERY_ITEMS = [
  { label: 'ojai — arch, garden rose', cat: 'Weddings',     ratio: 'portrait', span: 'a' },
  { label: 'hotel laurel — lobby install', cat: 'Installations', ratio: 'landscape', span: 'b' },
  { label: 'table study 12 — ranunculus', cat: 'Weddings',   ratio: 'square',   span: 'c' },
  { label: 'winter wreath — olive & pepperberry', cat: 'Seasonal', ratio: 'portrait', span: 'd' },
  { label: 'workshop vii — long table', cat: 'Workshops',    ratio: 'landscape', span: 'e' },
  { label: 'bouquet — feb delivery', cat: 'Bouquets',        ratio: 'portrait', span: 'f' },
  { label: 'malibu — ceremony, oak', cat: 'Weddings',        ratio: 'tall',     span: 'g' },
  { label: 'brand launch — seed dtla', cat: 'Installations', ratio: 'square',   span: 'h' },
  { label: 'mantle — thanksgiving', cat: 'Seasonal',         ratio: 'landscape', span: 'i' },
  { label: 'single stem — iceland poppy', cat: 'Bouquets',   ratio: 'portrait', span: 'j' },
  { label: 'pasadena — reception ceiling', cat: 'Weddings',  ratio: 'landscape', span: 'k' },
  { label: 'study 07 — hellebore', cat: 'Workshops',         ratio: 'square',   span: 'l' },
];

const Gallery = ({ layout = 'editorial' }) => {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const cats = ['All', 'Weddings', 'Installations', 'Bouquets', 'Seasonal', 'Workshops'];
  const items = GALLERY_ITEMS.filter((g) => filter === 'All' || g.cat === filter);

  return (
    <section className="gallery" id="work">
      <div className="section-head section-head--split">
        <div>
          <div className="section-head__eyebrow">— 03 &nbsp; Selected Work</div>
          <h2 className="section-head__title">A year of <em>rooms</em>,<br />measured in stems.</h2>
        </div>
        <div className="gallery__filters">
          {cats.map((c) => (
            <button
              key={c}
              className={`chip ${filter === c ? 'chip--on' : ''}`}
              onClick={() => setFilter(c)}
            >{c}</button>
          ))}
        </div>
      </div>

      <div className={`gallery__grid gallery__grid--${layout}`}>
        {items.map((g, i) => (
          <figure
            key={g.label}
            className={`tile tile--${g.span}`}
            onClick={() => setLightbox(i)}
            style={{ '--i': i }}
          >
            <Placeholder label={g.label} ratio={g.ratio} tone={0.4 + (i % 5) * 0.07} />
            <figcaption>
              <span className="tile__cat">{g.cat}</span>
              <span className="tile__title">{g.label}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {lightbox !== null && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox__close" onClick={() => setLightbox(null)} aria-label="Close">×</button>
          <button className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); setLightbox((v) => (v - 1 + items.length) % items.length); }}>←</button>
          <div className="lightbox__frame" onClick={(e) => e.stopPropagation()}>
            <Placeholder label={items[lightbox].label} ratio="landscape" tone={0.6} />
            <div className="lightbox__caption">
              <span>{items[lightbox].cat}</span>
              <strong>{items[lightbox].label}</strong>
              <span>{lightbox + 1} / {items.length}</span>
            </div>
          </div>
          <button className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); setLightbox((v) => (v + 1) % items.length); }}>→</button>
        </div>
      )}
    </section>
  );
};

/* ---------------- Testimonials ---------------- */
const Testimonials = () => {
  const quotes = [
    { q: 'Our ceremony arch looked like it had grown out of the hillside. Guests are still talking about the smell of the garden roses.', a: 'Maya & Jonas', m: 'Ojai, May 2025' },
    { q: 'Henry transformed our lobby into something that actually makes people stop and look up from their phones. We refresh quarterly now.', a: 'Hotel Laurel', m: 'Newport Beach' },
    { q: 'Thursday mornings feel like a small holiday. The bouquets are quiet and strange in the best way.', a: 'Claire R.', m: 'Subscriber, 2 yrs' },
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % quotes.length), 7200);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__inner">
        <div className="section-head__eyebrow">— 04 &nbsp; In their words</div>
        <blockquote className="testimonials__quote" key={i}>
          <span className="testimonials__mark">“</span>
          <p>{quotes[i].q}</p>
          <footer>
            <strong>{quotes[i].a}</strong>
            <span>{quotes[i].m}</span>
          </footer>
        </blockquote>
        <div className="testimonials__dots">
          {quotes.map((_, n) => (
            <button key={n} className={`dot-btn ${n === i ? 'dot-btn--on' : ''}`} onClick={() => setI(n)} aria-label={`Quote ${n + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------------- Instagram ---------------- */
const Instagram = () => {
  const posts = [
    { l: 'studio — monday cuts',  r: 'square' },
    { l: 'install — seed dtla',   r: 'square' },
    { l: 'ranunculus close',      r: 'square' },
    { l: 'workshop vii',          r: 'square' },
    { l: 'garden rose — koko',    r: 'square' },
    { l: 'thanksgiving mantle',   r: 'square' },
  ];
  return (
    <section className="ig" id="journal">
      <div className="ig__head">
        <div>
          <div className="section-head__eyebrow">— 05 &nbsp; Lately</div>
          <h2 className="section-head__title">Follow along <em>@petaltothemeadow</em></h2>
        </div>
        <a className="ig__handle" href="https://www.instagram.com/petaltothemeadow/" target="_blank" rel="noreferrer">
          Open Instagram <span aria-hidden>↗</span>
        </a>
      </div>
      <div className="ig__grid">
        {posts.map((p, i) => (
          <a key={i} href="https://www.instagram.com/petaltothemeadow/" target="_blank" rel="noreferrer" className="ig__post">
            <Placeholder label={p.l} ratio={p.r} tone={0.35 + (i % 4) * 0.08} />
            <div className="ig__hover">
              <span>View on Instagram</span>
              <span aria-hidden>↗</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

/* ---------------- Contact ---------------- */
const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', service: 'Wedding', date: '', message: '' });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState({});
  const onChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please add your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'A working email helps us reply';
    if (!form.message.trim() || form.message.trim().length < 10) next.message = 'A sentence or two, if you can';
    setErr(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  return (
    <section className="contact" id="contact">
      <div className="contact__grid">
        <div className="contact__left">
          <div className="section-head__eyebrow">— 06 &nbsp; Get in touch</div>
          <h2 className="contact__title">Tell us about<br />the room you want<br /><em>to remember.</em></h2>
          <div className="contact__details">
            <div>
              <div className="label">Email</div>
              <a href="mailto:info@petaltothemeadow.com">info@petaltothemeadow.com</a>
            </div>
            <div>
              <div className="label">Studio</div>
              <div className="value">Costa Mesa, California</div>
            </div>
            <div>
              <div className="label">Instagram</div>
              <a href="https://www.instagram.com/petaltothemeadow/" target="_blank" rel="noreferrer">@petaltothemeadow</a>
            </div>
            <div>
              <div className="label">Hours</div>
              <div className="value">Tues–Fri, 9–5<br />Sat by appointment</div>
            </div>
          </div>
        </div>

        <form className="contact__form" onSubmit={submit} noValidate>
          {sent ? (
            <div className="contact__sent">
              <div className="contact__sent-mark">✽</div>
              <h3>Thank you, {form.name.split(' ')[0] || 'friend'}.</h3>
              <p>We reply to every inquiry within two working days. In the meantime, a small cutting garden of ours is blooming on Instagram.</p>
              <button type="button" className="btn" onClick={() => { setSent(false); setForm({ name:'', email:'', service:'Wedding', date:'', message:'' }); }}>
                Send another
              </button>
            </div>
          ) : (
            <>
              <div className={`field ${err.name ? 'field--err' : ''}`}>
                <label>Your name</label>
                <input value={form.name} onChange={onChange('name')} placeholder="Henry Tieu" />
                {err.name && <span className="field__err">{err.name}</span>}
              </div>
              <div className={`field ${err.email ? 'field--err' : ''}`}>
                <label>Email</label>
                <input type="email" value={form.email} onChange={onChange('email')} placeholder="you@domain.com" />
                {err.email && <span className="field__err">{err.email}</span>}
              </div>
              <div className="field field--row">
                <div>
                  <label>Service</label>
                  <select value={form.service} onChange={onChange('service')}>
                    <option>Wedding</option>
                    <option>Corporate install</option>
                    <option>Bouquet subscription</option>
                    <option>Seasonal decor</option>
                    <option>Workshop</option>
                    <option>Something else</option>
                  </select>
                </div>
                <div>
                  <label>Date (approx.)</label>
                  <input type="text" value={form.date} onChange={onChange('date')} placeholder="May 2026, or TBD" />
                </div>
              </div>
              <div className={`field ${err.message ? 'field--err' : ''}`}>
                <label>Tell us a little</label>
                <textarea rows="4" value={form.message} onChange={onChange('message')} placeholder="A venue, a color feeling, a season you love…" />
                {err.message && <span className="field__err">{err.message}</span>}
              </div>
              <button type="submit" className="btn btn--primary">
                Send inquiry <span aria-hidden>→</span>
              </button>
              <p className="contact__fine">We read every note ourselves. No automations, no funnels.</p>
            </>
          )}
        </form>
      </div>
    </section>
  );
};

/* ---------------- Footer ---------------- */
const Footer = () => (
  <footer className="footer">
    <div className="footer__mark">
      <span>Petal</span>
      <span className="footer__star">✽</span>
      <span>to the</span>
      <span className="footer__star">✽</span>
      <span>Meadow</span>
    </div>
    <div className="footer__rows">
      <div>
        <div className="label">Studio</div>
        <div>Costa Mesa, CA</div>
        <div>info@petaltothemeadow.com</div>
      </div>
      <div>
        <div className="label">Follow</div>
        <a href="https://www.instagram.com/petaltothemeadow/" target="_blank" rel="noreferrer">@petaltothemeadow</a>
        <div>Pinterest — soon</div>
      </div>
      <div>
        <div className="label">Colophon</div>
        <div>Designed in-studio, 2026</div>
        <div>Set in Cormorant &amp; DM Sans</div>
      </div>
    </div>
    <div className="footer__legal">
      <span>© 2026 Petal to the Meadow. All stems reserved.</span>
      <span>Site by the studio</span>
    </div>
  </footer>
);

Object.assign(window, {
  Nav, Hero, Marquee, About, Services, Gallery, Testimonials, Instagram, Contact, Footer,
});
