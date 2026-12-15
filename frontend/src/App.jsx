import React, { useEffect, useRef, useState } from 'react';
import {
  i18n, steps, kandams, services, countries, fallbackVoices, offices, stays,
  greatThings, trust, visitors, history,
  waLink, defaultWaText, PHONE_DISPLAY, PHONE_ALT, EMAIL,
} from './data.js';

/* ---------- helpers ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver(
      (en) => en.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/* rising embers */
function Embers() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, ps, raf;
    const init = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      ps = Array.from({ length: Math.round(w * h / 14000) }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + 0.3,
        v: Math.random() * 0.35 + 0.08, p: Math.random() * 6.28, dx: (Math.random() - 0.5) * 0.15,
      }));
    };
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const q of ps) {
        if (!reduce) { q.y -= q.v; q.x += q.dx + Math.sin(t / 1800 + q.p) * 0.12; if (q.y < -3) { q.y = h + 3; q.x = Math.random() * w; } }
        const a = 0.25 + 0.6 * Math.abs(Math.sin(t / 1300 + q.p));
        ctx.fillStyle = `rgba(255,${130 + (q.p * 20) % 70},50,${a})`;
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 6.283); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    init(); raf = requestAnimationFrame(draw);
    window.addEventListener('resize', init);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', init); };
  }, []);
  return <canvas ref={ref} className="embers" aria-hidden="true" />;
}

const SIGNS = ['♈︎', '♉︎', '♊︎', '♋︎', '♌︎', '♍︎', '♎︎', '♏︎', '♐︎', '♑︎', '♒︎', '♓︎'];

function Wheel({ className = '' }) {
  return (
    <svg className={`wheel ${className}`} viewBox="-200 -200 400 400" aria-hidden="true">
      <g className="spin-a">
        <circle r="196" /><circle r="152" />
        {Array.from({ length: 72 }).map((_, i) => <line key={i} y1="-196" y2={i % 6 ? -188 : -178} transform={`rotate(${i * 5})`} />)}
        {SIGNS.map((s, i) => (
          <g key={i} transform={`rotate(${i * 30})`}>
            <line y1="-152" y2="-196" />
            <text y="-166" textAnchor="middle" transform="rotate(15 0 -166)">{s}</text>
          </g>
        ))}
      </g>
      <g className="spin-b">
        <circle r="120" className="dash" />
        <polygon points="0,-104 90,52 -90,52" /><polygon points="0,104 90,-52 -90,-52" />
        <circle r="60" />
      </g>
    </svg>
  );
}

function Ring({ children, size = 'md' }) {
  return (
    <span className={`ring ring-${size}`} aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" className="r1" /><circle cx="50" cy="50" r="38" className="r2" />
        {Array.from({ length: 24 }).map((_, i) => <line key={i} x1="50" y1="2" x2="50" y2="6" transform={`rotate(${i * 15} 50 50)`} />)}
      </svg>
      <b>{children}</b>
    </span>
  );
}

function Leaf({ className = '', children }) {
  return <div className={`leaf ${className}`}><span className="hole" /><span className="hole r" />{children}</div>;
}

const Pill = ({ children }) => <span className="pill">{children}</span>;

function WaIcon() {
  return <svg className="waic" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11 19.9L3 29l6.300-1.900A13 13 0 1 0 16 3zm0 2.400a10.600 10.600 0 1 1-5.600 19.600l-.4-.2-3.700 1.100 1.200-3.600-.3-.4A10.600 10.600 0 0 1 16 5.400zm-4 5.100c-.3 0-.7.100-1 .5-.4.400-1.300 1.300-1.300 3.100s1.400 3.600 1.600 3.900c.2.200 2.700 4.200 6.600 5.700 3.300 1.300 3.900 1 4.600.9.700-.1 2.300-.9 2.600-1.800.3-.9.300-1.600.2-1.800-.1-.2-.4-.3-.8-.5s-2.300-1.100-2.600-1.300c-.4-.1-.6-.2-.9.200-.3.400-1 1.300-1.200 1.500-.2.300-.4.300-.8.100-.4-.2-1.600-.6-3.100-1.900-1.100-1-1.900-2.300-2.100-2.700-.2-.4 0-.6.200-.8l.6-.7c.2-.2.300-.4.400-.7.100-.3.100-.5 0-.7l-1.200-2.900c-.3-.7-.6-.6-.9-.6z" /></svg>;
}

function Actions({ center = true }) {
  return (
    <div className={`actions ${center ? 'c' : ''}`}>
      <a className="btn white" href="#contact">Book a Reading</a>
      <a className="btn dark" href={waLink(defaultWaText())} target="_blank" rel="noreferrer"><WaIcon /> Chat on WhatsApp</a>
    </div>
  );
}

function Head({ pill, title, sub }) {
  return (
    <div className="head reveal">
      <Pill>{pill}</Pill>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

/* ---------- sections ---------- */
function Header({ lang, setLang, t }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  return (
    <header className="hdr">
      <div className={`pillnav ${open ? 'open' : ''}`}>
        <a href="#home" className="brand" onClick={() => setOpen(false)}>Agathiya<i>Nadi</i></a>
        <nav className="links" aria-label="Primary">
          {t.nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
          <button className="lang" onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}>{t.lang}</button>
        </nav>
        <a className="btn white sm book" href="#contact" onClick={() => setOpen(false)}>Book a Reading</a>
        <button className={`burger ${open ? 'x' : ''}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
      </div>
    </header>
  );
}

function Hero({ t }) {
  return (
    <section id="home" className="hero">
      <Wheel className="hero-wheel" />
      <Leaf className="hl hl-l"><p>அகத்தியர்</p><i /><i /><i /><i /></Leaf>
      <Leaf className="hl hl-r"><p>சிவ நாடி</p><i /><i /><i /><i /></Leaf>
      <div className="wrap hero-in">
        <Pill>250+ years · 5 generations · Vaitheeswaran Koil &amp; Chennai</Pill>
        <h1>{t.h1a}<br /><em>{t.h1b}</em></h1>
        <p className="lead">{t.lead}</p>
        <Actions />
      </div>
    </section>
  );
}

function Strip() {
  return (
    <div className="strip" role="note">
      <div className="strip-track">
        {[0, 1].map((k) => (
          <span key={k} aria-hidden={k === 1}>
            Destiny is not unchangeable ✦ It is changeable ✦ Nadi astrology only can do it ✦ விதியை மாற்றலாம் ✦&nbsp;
          </span>
        ))}
      </div>
    </div>
  );
}

function Welcome() {
  const pts = [
    ['❦', 'The oldest nadi astrology centre, in the family for 250+ years'],
    ['◉', 'Online service for seekers all over the world'],
    ['✎', 'A copy of your palm-leaf reading, translated for you'],
    ['☉', 'Guidance across life, remedies and poojas'],
  ];
  return (
    <section id="about" className="sec">
      <div className="wrap welcome">
        <div className="frame-wrap reveal">
          <div className="frame">
            <div className="frame-in">
              <Wheel className="frame-wheel" />
              <Leaf className="frame-leaf"><p>Sri Agathiya<br />Siva Nadi</p><i /><i /><i /></Leaf>
              <span className="sig">Iswariya Sivasamy</span>
            </div>
          </div>
        </div>
        <div className="reveal d1">
          <Pill>Dear Visitors</Pill>
          <h2 className="left">Welcome to<br />Sivasamy Siva Nadi Astrology Center</h2>
          <p>This centre is run by Iswariya Sivasamy, daughter of Guruji A. Sivasamy of Srimahasiva Nadi Astrology, Vaitheeswaran Koil. We are the oldest nadi astrology centre, offering our service online to people across the world.</p>
          <p>Come — let us know more about the peculiar and wonderful science of nadi astrology.</p>
          <ul className="icolist">
            {pts.map(([g, x]) => <li key={x}><span>{g}</span>{x}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Great() {
  return (
    <section id="nadi" className="sec glow">
      <div className="wrap">
        <Head pill="About Nadi" title={<>Great Things About Nadi<br />Astrology</>} sub="Only the blessed receive their ancient predictions. Here is what you can expect from us." />
        <div className="cards3">
          {greatThings.map((c, i) => (
            <article key={c.t} className={`gcard reveal d${i % 3}`}>
              <Ring>{c.g}</Ring>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
            </article>
          ))}
        </div>
        <Actions />
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="sec">
      <div className="wrap">
        <Head pill="Our Services" title="What We Offer" sub="From nadi astrology to remedies — each service is tailored to your journey." />
        <div className="svc reveal">
          {services.map((s) => (
            <article key={s.t} className="svc-i">
              <Ring size="lg">{s.g}</Ring>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <a href={waLink(`Namaste 🙏 I came across your website and would like to know about ${s.q}.`)} target="_blank" rel="noreferrer">Read more →</a>
            </article>
          ))}
          <article className="svc-i svc-ask">
            <h3>Not sure what you need?</h3>
            <p>Tell us a little about yourself and we will guide you.</p>
            <a className="btn white sm" href={waLink(defaultWaText())} target="_blank" rel="noreferrer">Ask us on WhatsApp</a>
          </article>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section id="lineage" className="sec arch">
      <div className="wrap">
        <div className="arc-top" aria-hidden="true"><Wheel /></div>
        <Head pill="Our Lineage" title="Why So Many Trust Our Nadi Centre" sub="Five generations of the Sivasamy family — the same tradition, carried carefully from one generation to the next." />
        <div className="cards3 tiles">
          {trust.map((c, i) => (
            <article key={c.t} className={`tile reveal d${i % 3}`}>
              <span className="mono">{c.g}</span>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
            </article>
          ))}
        </div>
        <Actions />
      </div>
    </section>
  );
}

function LeafFinder() {
  const [p, setP] = useState(0);
  const [hold, setHold] = useState(false);
  const done = p >= 100;
  useEffect(() => {
    if (done) return;
    const id = setInterval(() => setP((v) => (hold ? Math.min(100, v + 2.5) : Math.max(0, v - 3))), 40);
    return () => clearInterval(id);
  }, [hold, done]);
  return (
    <div className="finder reveal">
      <button
        className={`thumb ${hold ? 'on' : ''} ${done ? 'done' : ''}`} style={{ '--p': p }}
        onPointerDown={() => setHold(true)} onPointerUp={() => setHold(false)} onPointerLeave={() => setHold(false)} onPointerCancel={() => setHold(false)}
        onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && setHold(true)} onKeyUp={() => setHold(false)}
        aria-label="Press and hold to search for your leaf"
      >
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {[14, 22, 30, 38].map((r) => <ellipse key={r} cx="50" cy="52" rx={r * 0.85} ry={r * 1.15} />)}
          <path d="M50 20 C40 40 42 70 50 84" /><path d="M50 20 C60 40 58 70 50 84" />
        </svg>
        <span className="scan" />
      </button>
      <div className="finder-t" aria-live="polite">
        {done ? (
          <>
            <h3>A leaf stirs in the library…</h3>
            <p>This is a symbolic taste of the process. To search your real leaf, share your details with us.</p>
            <a className="btn white sm" href="#contact">Search my leaf</a>
          </>
        ) : (
          <>
            <h3>Feel the search begin</h3>
            <p>Press and hold the thumb print — this is how a nadi reader begins.</p>
            <div className="bar"><i style={{ width: `${p}%` }} /></div>
          </>
        )}
      </div>
    </div>
  );
}

function Online() {
  return (
    <section id="online" className="sec glow">
      <div className="wrap">
        <Head pill="Online Prediction" title="Can’t Travel to Vaitheeswaran Koil?" sub="Fill in the online questionnaire and email us your details. We search for your palm leaf and send the prediction in a short time. If no leaf is found, your fee is returned." />
        <div className="steps">
          {steps.map((s, i) => (
            <article key={s.n} className={`step reveal d${i % 4}`}>
              <span className="n">{s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </article>
          ))}
        </div>
        <div className="online-note reveal">
          <p><b>Skype service:</b> request and book an appointment by Skype. &nbsp;<b>Note:</b> predictions sent by email to people abroad are chargeable.</p>
          <div className="actions c">
            <a className="btn white" href="https://iswariyasivasamy.com/wp-content/themes/sivasamy/images/online_form.docx" target="_blank" rel="noreferrer">Download online form</a>
            <a className="btn dark" href="#contact">Send my details</a>
          </div>
        </div>
        <LeafFinder />
      </div>
    </section>
  );
}

function Kandams() {
  const [i, setI] = useState(0);
  const k = kandams[i];
  return (
    <section id="kandams" className="sec">
      <div className="wrap">
        <Head pill="Kandams" title="Twelve Chapters of a Single Life" sub="A nadi reading is arranged in chapters called kandams. Choose one to see what it speaks about." />
        <div className="kand reveal">
          <div className="tabs" role="tablist" aria-label="Kandams">
            {kandams.map(([r], idx) => <button key={r} role="tab" aria-selected={idx === i} className={idx === i ? 'on' : ''} onClick={() => setI(idx)}>{r}</button>)}
          </div>
          <div className="kpanel">
            <div key={i} className="fade">
              <span className="kn">{k[0]}</span>
              <h3>{k[1]} Kandam</h3>
              <p>{k[2]}</p>
              <a className="btn white sm" href={waLink(`Namaste 🙏 I came across your website and would like to know about the ${k[1]} Kandam.`)} target="_blank" rel="noreferrer">Ask about this kandam</a>
            </div>
          </div>
        </div>
        <p className="foot-note reveal">Beyond these twelve, the leaves also carry chapters on remedies (Shanti Parihara), dasha-bhukti periods and spiritual initiation.</p>
      </div>
    </section>
  );
}

function History() {
  return (
    <section id="history" className="sec glow">
      <div className="wrap">
        <Head pill="History" title="History of Nadi Astrology" />
        <div className="hist reveal">
          {history.map((x) => <p key={x}>{x}</p>)}
        </div>
        <div className="cn reveal">
          <h3>Countries We Serve</h3>
          <div className="marq"><div className="marq-t">{[...countries, ...countries].map((c, i) => <span key={i}>{c}</span>)}</div></div>
        </div>
      </div>
    </section>
  );
}

function Visitors() {
  const ini = (n) => n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  return (
    <section id="visitors" className="sec">
      <div className="wrap">
        <Head pill="Our Visitors" title="Distinguished People Who Have Visited Us" />
        <ul className="vis reveal">
          {visitors.map((n) => <li key={n}><span>{ini(n)}</span>{n}</li>)}
        </ul>
      </div>
    </section>
  );
}

function Voices() {
  const [list, setList] = useState(fallbackVoices);
  useEffect(() => {
    fetch('/api/testimonials').then((r) => r.json()).then((d) => Array.isArray(d) && d.length && setList(d.slice(0, 8))).catch(() => {});
  }, []);
  return (
    <section id="voices" className="sec">
      <div className="wrap">
        <Head pill="Testimonials" title="Real Stories. Real Guidance." />
        <div className="voices">
          {list.map((v, i) => (
            <figure key={v._id} className={`vcard reveal d${i % 4}`}>
              <blockquote>“{v.text}”</blockquote>
              <figcaption><span className="mono sm">{(v.name || '?')[0]}</span><div><b>{v.name}</b>{v.place && <small>{v.place}</small>}</div></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="sec cta-sec">
      <div className="wrap">
        <div className="cta reveal">
          <Wheel className="cw cw-l" /><Wheel className="cw cw-r" />
          <div className="cta-in">
            <Pill>Ready to Begin?</Pill>
            <h2>Ready to Find Your Leaf?</h2>
            <p>Take the first step toward clarity, direction and peace.</p>
            <Actions />
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [f, setF] = useState({ name: '', phone: '', email: '', country: '', service: 'Nadi Astrology reading', message: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setErr('');
    if (f.name.trim().length < 2) return setErr('Please enter your name.');
    if (!/^[+\d][\d\s\-()]{6,22}$/.test(f.phone.trim())) return setErr('Please enter a valid phone number.');
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return setErr('Please enter a valid email.');
    if (f.message.trim().length < 3) return setErr('Please write a short message.');
    setBusy(true);
    const text =
      `Namaste 🙏 I came across your website (${window.location.host}) and would like to enquire.\n\n` +
      `Name: ${f.name.trim()}\nPhone: ${f.phone.trim()}\n` +
      (f.email ? `Email: ${f.email.trim()}\n` : '') + (f.country ? `Country: ${f.country.trim()}\n` : '') +
      `Service: ${f.service}\nMessage: ${f.message.trim()}`;
    try {
      const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 3000);
      await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f), signal: ctl.signal });
      clearTimeout(to);
    } catch { /* best effort */ }
    window.location.href = waLink(text);
    setTimeout(() => setBusy(false), 4000);
  };

  return (
    <section id="contact" className="sec glow">
      <div className="wrap">
        <Head pill="Contact Us" title="Send Us a Message" sub="Share your details and we will continue the conversation on WhatsApp." />
        <div className="cgrid">
          <form className="form reveal" onSubmit={submit} noValidate>
            <div className="row">
              <label>Full name *<input value={f.name} onChange={set('name')} autoComplete="name" /></label>
              <label>Phone / WhatsApp *<input value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="+91 …" /></label>
            </div>
            <div className="row">
              <label>Email<input type="email" value={f.email} onChange={set('email')} autoComplete="email" /></label>
              <label>Country<input value={f.country} onChange={set('country')} autoComplete="country-name" /></label>
            </div>
            <label>I am interested in
              <select value={f.service} onChange={set('service')}>
                {services.map((s) => <option key={s.q}>{s.q === 'Nadi Astrology' ? 'Nadi Astrology reading' : s.q}</option>)}
                <option>Online / Skype reading</option>
              </select>
            </label>
            <label>Message *<textarea rows="4" value={f.message} onChange={set('message')} /></label>
            {err && <p className="err" role="alert">{err}</p>}
            <button className="btn white wide" disabled={busy}>{busy ? 'Opening WhatsApp…' : 'Send via WhatsApp'}</button>
            <p className="tiny">Your message is saved securely and opens in WhatsApp, pre-filled and ready to send.</p>
          </form>
          <div className="offices">
            {offices.map((o) => (
              <article key={o.t} className="ocard reveal">
                <h3>{o.t}</h3>
                <p><b>{o.n}</b></p>
                <p>{o.a}</p>
                <div className="actions">
                  <a className="btn dark sm" href={`tel:${o.tel}`}>Call {o.p}</a>
                  <a className="btn dark sm" href={o.map} target="_blank" rel="noreferrer">Directions</a>
                </div>
              </article>
            ))}
            <article className="ocard reveal">
              <h3>Direct</h3>
              <p>📞 <a href="tel:+919443828187">{PHONE_DISPLAY}</a> · <a href="tel:+917402327303">{PHONE_ALT}</a></p>
              <p>✉ <a href={`mailto:${EMAIL}`} className="brk">{EMAIL}</a></p>
              <details><summary>Where to stay in Vaitheeswaran Koil</summary>
                <ul className="stay">{stays.map(([n, a, p]) => <li key={n}><b>{n}</b><br />{a} · {p}</li>)}</ul>
              </details>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ t }) {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <a href="#home" className="brand">Agathiya<i>Nadi</i></a>
            <p className="tiny">Sri Agathiya Siva Nadi · Sivasamy Siva Nadi Astrology Center</p>
            <div className="actions">
              <a className="btn white sm" href="#contact">Book a Reading</a>
              <a className="btn dark sm" href={waLink(defaultWaText())} target="_blank" rel="noreferrer"><WaIcon /> WhatsApp</a>
            </div>
          </div>
          <div><h4>Explore</h4>{t.nav.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</div>
          <div><h4>Services</h4>{services.slice(0, 5).map((s) => <a key={s.t} href="#services">{s.t}</a>)}</div>
          <div><h4>Follow</h4>
            <a href="https://www.facebook.com/agathiyastrology.info" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://twitter.com/Agathiyastro" target="_blank" rel="noreferrer">Twitter</a>
            <a href="https://www.youtube.com/channel/UC9pCU0LgsqUAWE383aZpMOQ" target="_blank" rel="noreferrer">YouTube</a>
          </div>
        </div>
        <p className="disc"><b>Disclaimer:</b> Nadi astrology is a traditional belief system. Readings are for guidance only and are not a substitute for medical, legal or financial advice. Results are not guaranteed.</p>
        <p className="disc">© {new Date().getFullYear()} Sri Agathiya Siva Nadi. All rights reserved.</p>
      </div>
    </footer>
  );
}

function Floaters() {
  return (
    <div className="floaters">
      <a className="fab call" href="tel:+919443828187" aria-label="Call us">
        <svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
      </a>
      <a className="fab wa" href={waLink(defaultWaText())} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><WaIcon /></a>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en');
  useEffect(() => { localStorage.setItem('lang', lang); document.documentElement.lang = lang === 'ta' ? 'ta' : 'en'; }, [lang]);
  useReveal();
  const t = i18n[lang];
  return (
    <>
      <Embers />
      <Header lang={lang} setLang={setLang} t={t} />
      <main>
        <Hero t={t} />
        <Strip />
        <Welcome />
        <Great />
        <Services />
        <Trust />
        <Online />
        <Kandams />
        <History />
        <Visitors />
        <Voices />
        <CTA />
        <Contact />
      </main>
      <Footer t={t} />
      <Floaters />
    </>
  );
}
