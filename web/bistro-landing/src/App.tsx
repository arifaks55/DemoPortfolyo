import { useState, type FormEvent } from 'react'
import hero from './assets/hero.jpg'
import interior from './assets/interior.jpg'
import dining from './assets/dining.jpg'
import pasta from './assets/pasta.jpg'
import terrace from './assets/terrace.jpg'

const gallery = [
  { src: interior, alt: 'Main dining room with warm lighting' },
  { src: pasta, alt: 'Fresh pasta with pesto and cherry tomatoes' },
  { src: dining, alt: 'Open dining hall with wooden tables' },
  { src: terrace, alt: 'Terrace overlooking the water' },
]

const menu = [
  { cat: 'Starters', items: [
    { n: 'Burrata & Heirloom Tomato', d: 'Basil oil, aged balsamic, sourdough crisps', p: 14 },
    { n: 'Charred Octopus', d: 'Smoked paprika, lemon, crushed potatoes', p: 18 },
  ] },
  { cat: 'Mains', items: [
    { n: 'Truffle Tagliatelle', d: 'Fresh egg pasta, black truffle, parmesan', p: 26 },
    { n: 'Herb-Crusted Lamb', d: 'Rosemary jus, roasted root vegetables', p: 34 },
    { n: 'Seared Sea Bass', d: 'Saffron risotto, fennel salad', p: 31 },
  ] },
  { cat: 'Desserts', items: [
    { n: 'Olive Oil Cake', d: 'Citrus mascarpone, candied orange', p: 11 },
    { n: 'Dark Chocolate Fondant', d: 'Vanilla bean gelato', p: 12 },
  ] },
]
const slots = ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00']
const reviews = [
  { t: 'The best tagliatelle I have ever had. Service was warm and attentive.', a: 'Elena R.' },
  { t: 'Beautiful room, seasonal menu, and a wine list worth the trip.', a: 'Marcus T.' },
  { t: 'Perfect for our anniversary. Booking online took 20 seconds.', a: 'Sofia & Dan' },
]

export default function App() {
  const [sent, setSent] = useState<null | { name: string; date: string; time: string; guests: number }>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [time, setTime] = useState('19:00')
  const todayStr = new Date().toISOString().slice(0, 10)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name')).trim()
    const email = String(f.get('email')).trim()
    const date = String(f.get('date'))
    const guests = Number(f.get('guests'))
    const err: Record<string, string> = {}
    if (name.length < 2) err.name = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(email)) err.email = 'Please enter a valid email'
    if (!date || date < todayStr) err.date = 'Pick today or a future date'
    setErrors(err)
    if (Object.keys(err).length === 0) setSent({ name, date, time, guests })
  }

  return (
    <>
      <nav className="nav">
        <a className="brand" href="#top">Maison Olive</a>
        <div>
          <a href="#menu">Menu</a><a href="#about">About</a><a href="#reviews">Reviews</a>
          <a className="btn small" href="#book">Book a table</a>
        </div>
      </nav>

      <header id="top" className="hero" style={{ backgroundImage: `linear-gradient(#0007,#000b), url(${hero})` }}>
        <p className="eyebrow">Mediterranean kitchen · Est. 2014</p>
        <h1>Seasonal food,<br />slow evenings.</h1>
        <p className="lead">Hand-made pasta, wood-fired mains and a cellar of small-grower wines.</p>
        <a className="btn" href="#book">Reserve your table</a>
      </header>

      <section id="about" className="about">
        <div><strong>12</strong><span>local farms</span></div>
        <div><strong>4.9★</strong><span>1,200+ reviews</span></div>
        <div><strong>Tue–Sun</strong><span>17:30 – 23:00</span></div>
      </section>

      <section className="section">
        <h2>Our space</h2>
        <div className="gallery">
          {gallery.map((g) => <img key={g.src} src={g.src} alt={g.alt} loading="lazy" />)}
        </div>
      </section>

      <section id="menu" className="section">
        <h2>The menu</h2>
        <div className="menu">
          {menu.map((g) => (
            <div key={g.cat}>
              <h3>{g.cat}</h3>
              {g.items.map((i) => (
                <div className="item" key={i.n}>
                  <div><b>{i.n}</b><p>{i.d}</p></div>
                  <span>${i.p}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section id="reviews" className="section alt">
        <h2>Guests say</h2>
        <div className="reviews">
          {reviews.map((r) => <blockquote key={r.a}>“{r.t}”<footer>— {r.a}</footer></blockquote>)}
        </div>
      </section>

      <section id="book" className="section">
        <h2>Book a table</h2>
        {sent ? (
          <div className="confirm" role="status">
            <h3>You're booked, {sent.name}! 🎉</h3>
            <p>{sent.guests} {sent.guests === 1 ? 'guest' : 'guests'} · {sent.date} at {sent.time}</p>
            <p className="note">Demo only — no email is actually sent.</p>
            <button className="btn" onClick={() => setSent(null)}>Make another booking</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <label>Name<input name="name" placeholder="Jane Doe" />{errors.name && <em>{errors.name}</em>}</label>
            <label>Email<input name="email" type="email" placeholder="jane@email.com" />{errors.email && <em>{errors.email}</em>}</label>
            <label>Date<input name="date" type="date" min={todayStr} defaultValue={todayStr} />{errors.date && <em>{errors.date}</em>}</label>
            <label>Guests
              <select name="guests" defaultValue="2">{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n}>{n}</option>)}</select>
            </label>
            <div className="slots" role="radiogroup" aria-label="Time">
              {slots.map((t) => (
                <button type="button" key={t} className={t === time ? 'slot on' : 'slot'} onClick={() => setTime(t)}>{t}</button>
              ))}
            </div>
            <button className="btn" type="submit">Confirm reservation</button>
          </form>
        )}
      </section>

      <footer className="foot">© 2026 Maison Olive · 12 Harbour Street · +1 555 0142</footer>
    </>
  )
}
