import Assistant from "./assistant";
import React, { useEffect, useMemo, useState } from 'react';
import {
  Link, Route, Routes, useNavigate, useParams
} from 'react-router-dom';

import {
  Search, MapPin, CalendarDays, Users, Heart, Star, ArrowRight,
  SlidersHorizontal, Home, Menu, X, ChevronLeft, ShieldCheck,
  KeyRound, CheckCircle2, Plus, Minus, BedDouble, Bath, Wifi,
  Car, Coffee, Trees, Waves, Sparkles, UserRound, LogOut,
  LayoutDashboard, Building2, CalendarCheck, Trash2
} from 'lucide-react';

// --------------------------------------------------
// SAMPLE PROPERTY DATA
// --------------------------------------------------

const sampleProperties = [
  {
    id: 1,
    title: 'Sunlit designer apartment',
    city: 'Gurugram, Haryana',
    type: 'Apartment',
    price: 4200,
    rating: 4.92,
    reviews: 128,
    beds: 2,
    baths: 1,
    guests: 4,
    tag: 'Guest favourite',
    image: 'photo-1522708323590-d24dbb6b0267',
    desc: 'A calm, beautifully furnished apartment with warm textures, a bright living room and everything you need for a relaxed city stay.',
    amenities: ['Wifi', 'Kitchen', 'Air conditioning', 'Workspace'],
    host: 'Aarav',
    color: '#e8e6d8'
  },
  {
    id: 2,
    title: 'The little garden house',
    city: 'Noida, Uttar Pradesh',
    type: 'House',
    price: 5600,
    rating: 4.88,
    reviews: 94,
    beds: 2,
    baths: 2,
    guests: 4,
    tag: 'Rare find',
    image: 'photo-1449158743715-0a90ebb6d2d8',
    desc: 'A peaceful private home with a leafy outdoor corner, thoughtfully designed interiors and room to slow down.',
    amenities: ['Wifi', 'Garden', 'Kitchen', 'Free parking'],
    host: 'Meera',
    color: '#e4e9df'
  },
  {
    id: 3,
    title: 'Minimal loft near the metro',
    city: 'Delhi, India',
    type: 'Apartment',
    price: 3200,
    rating: 4.81,
    reviews: 211,
    beds: 1,
    baths: 1,
    guests: 2,
    tag: 'Great location',
    image: 'photo-1505693416388-ac5ce068fe85',
    desc: 'A compact, modern loft with clean lines, excellent natural light and convenient access to the city.',
    amenities: ['Wifi', 'Kitchen', 'Workspace', 'Air conditioning'],
    host: 'Kabir',
    color: '#e8dfd5'
  },
  {
    id: 4,
    title: 'Weekend poolside villa',
    city: 'Jaipur, Rajasthan',
    type: 'Villa',
    price: 9800,
    rating: 4.97,
    reviews: 76,
    beds: 3,
    baths: 3,
    guests: 6,
    tag: 'Guest favourite',
    image: 'photo-1613490493576-7fde63acd811',
    desc: 'A spacious getaway with inviting shared spaces, a sunny pool area and room for family or friends.',
    amenities: ['Pool', 'Wifi', 'Free parking', 'Kitchen'],
    host: 'Ananya',
    color: '#e8ded1'
  },
  {
    id: 5,
    title: 'Quiet studio with a view',
    city: 'Pune, Maharashtra',
    type: 'Studio',
    price: 2700,
    rating: 4.76,
    reviews: 62,
    beds: 1,
    baths: 1,
    guests: 2,
    tag: 'Good value',
    image: 'photo-1505693416388-ac5ce068fe85',
    desc: 'A practical, comfortable studio with a simple design and a lovely view for a short city break.',
    amenities: ['Wifi', 'Kitchenette', 'Lift', 'Workspace'],
    host: 'Rohan',
    color: '#e2e7e9'
  },
  {
    id: 6,
    title: 'Coastal-inspired family home',
    city: 'Goa, India',
    type: 'House',
    price: 7200,
    rating: 4.9,
    reviews: 143,
    beds: 3,
    baths: 2,
    guests: 6,
    tag: 'Guest favourite',
    image: 'photo-1600210492486-724fe5c67fb0',
    desc: 'An airy home with relaxed coastal styling, shared spaces and easy access to local favourites.',
    amenities: ['Wifi', 'Kitchen', 'Free parking', 'Outdoor dining'],
    host: 'Tara',
    color: '#e5e6d9'
  },
  {
    id: 7,
    title: 'Warm wood cabin retreat',
    city: 'Manali, Himachal Pradesh',
    type: 'Cabin',
    price: 6400,
    rating: 4.93,
    reviews: 88,
    beds: 2,
    baths: 1,
    guests: 4,
    tag: 'Nature escape',
    image: 'photo-1449158743715-0a90ebb6d2d8',
    desc: 'A cozy timber retreat for slow mornings, mountain air and relaxed evenings after exploring outdoors.',
    amenities: ['Mountain view', 'Wifi', 'Heating', 'Kitchen'],
    host: 'Dev',
    color: '#e7dfd4'
  },
  {
    id: 8,
    title: 'Elegant city penthouse',
    city: 'Bengaluru, Karnataka',
    type: 'Apartment',
    price: 8500,
    rating: 4.86,
    reviews: 101,
    beds: 3,
    baths: 2,
    guests: 5,
    tag: 'Premium stay',
    image: 'photo-1600607687939-ce8a6c25118c',
    desc: 'A polished city home with a spacious lounge, contemporary furnishings and a convenient location.',
    amenities: ['Wifi', 'Kitchen', 'Gym access', 'Air conditioning'],
    host: 'Ishita',
    color: '#e0e6e1'
  }
];

const img = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

const money = n => '₹' + Number(n).toLocaleString('en-IN');

// --------------------------------------------------
// HEADER
// --------------------------------------------------

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Home size={19} /></span>
          <span>homely<span className="brand-dark">hub</span></span>
        </Link>

        <nav className={open ? 'nav open' : 'nav'}>
          <a href="/#stays" onClick={() => setOpen(false)}>Explore stays</a>
          <Link to="/dashboard" onClick={() => setOpen(false)}>My bookings</Link>
          <Link to="/host" className="host-link" onClick={() => setOpen(false)}>Become a host</Link>
          <Link to="/login" className="nav-login" onClick={() => setOpen(false)}>
            <UserRound size={16} /> Sign in
          </Link>
        </nav>

        <button
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

// --------------------------------------------------
// SEARCH BAR
// --------------------------------------------------

function SearchBar({ onSearch, initial = '' }) {
  const [where, setWhere] = useState(initial);
  const [guests, setGuests] = useState('2 guests');
  const [type, setType] = useState('Any type');

  return (
    <form
      className="searchbar"
      onSubmit={e => {
        e.preventDefault();
        onSearch({ where, guests, type });
      }}
    >
      <label className="search-field">
        <MapPin size={18} />
        <span>
          <small>WHERE</small>
          <input
            value={where}
            onChange={e => setWhere(e.target.value)}
            placeholder="Search destinations"
          />
        </span>
      </label>

      <label className="search-field">
        <CalendarDays size={18} />
        <span>
          <small>CHECK IN / OUT</small>
          <span className="field-hint">Add your dates</span>
        </span>
      </label>

      <label className="search-field">
        <Users size={18} />
        <span>
          <small>WHO</small>
          <select value={guests} onChange={e => setGuests(e.target.value)}>
            <option>1 guest</option>
            <option>2 guests</option>
            <option>3 guests</option>
            <option>4 guests</option>
            <option>5 guests</option>
            <option>6 guests</option>
          </select>
        </span>
      </label>

      <label className="search-field type-field">
        <SlidersHorizontal size={18} />
        <span>
          <small>PROPERTY TYPE</small>
          <select value={type} onChange={e => setType(e.target.value)}>
            <option>Any type</option>
            <option>Apartment</option>
            <option>House</option>
            <option>Villa</option>
            <option>Studio</option>
            <option>Cabin</option>
          </select>
        </span>
      </label>

      <button className="search-submit" aria-label="Search">
        <Search size={20} />
      </button>
    </form>
  );
}

// --------------------------------------------------
// PROPERTY CARD
// --------------------------------------------------

function PropertyCard({ p, fav, onFav }) {
  return (
    <article className="property-card">
      <div className="card-image-wrap">
        <Link to={`/property/${p.id}`}>
          <img
            className="card-image"
            src={img(p.image, 700)}
            alt={p.title}
            loading="lazy"
            onError={e => {
              e.currentTarget.src =
                'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80';
            }}
          />
        </Link>

        <span className="image-tag">{p.tag}</span>

        <button
          className={`heart-btn ${fav ? 'is-fav' : ''}`}
          onClick={() => onFav(p.id)}
          aria-label="Save property"
        >
          <Heart size={19} fill={fav ? 'currentColor' : 'none'} />
        </button>
      </div>

      <Link to={`/property/${p.id}`} className="card-content">
        <div className="card-title-row">
          <h3>{p.title}</h3>
          <span className="rating">
            <Star size={14} fill="currentColor" /> {p.rating}
          </span>
        </div>

        <p className="muted">{p.city}</p>
        <p className="muted">
          {p.beds} bed · {p.baths} bath · {p.guests} guests
        </p>

        <p className="price">
          {money(p.price)} <span>/ night</span>
        </p>
      </Link>
    </article>
  );
}

// --------------------------------------------------
// HOME PAGE + SMART RECOMMENDATIONS
// --------------------------------------------------

function HomePage({ properties }) {
  const [filters, setFilters] = useState({
    where: '',
    guests: '2 guests',
    type: 'Any type'
  });

  const [active, setActive] = useState('All stays');
  const [favs, setFavs] = useState([]);

  const categories = [
    ['All stays', Home],
    ['Apartments', Building2],
    ['Houses', Trees],
    ['Villas', Sparkles],
    ['Cabins', Waves]
  ];

  // Normal property search and category filtering
  const shown = useMemo(() => {
    return properties.filter(p => {
      const q = filters.where.toLowerCase().trim();

      const typeMatch =
        filters.type === 'Any type' || p.type === filters.type;

      const catMatch =
        active === 'All stays' ||
        p.type === active.slice(0, -1) ||
        (active === 'Houses' && p.type === 'House') ||
        (active === 'Apartments' && p.type === 'Apartment');

      return (
        (!q ||
          p.city.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q)) &&
        typeMatch &&
        catMatch &&
        p.guests >= parseInt(filters.guests, 10)
      );
    });
  }, [properties, filters, active]);

  // SMART RECOMMENDATION ENGINE
  const recommended = useMemo(() => {
    const requestedGuests = parseInt(filters.guests, 10) || 1;
    const search = filters.where.toLowerCase().trim();

    return [...properties]
      .map(p => {
        let score = (Number(p.rating) || 4) * 2;

        // Destination or property title match
        if (
          search &&
          (p.city.toLowerCase().includes(search) ||
            p.title.toLowerCase().includes(search))
        ) {
          score += 10;
        }

        // Property type match
        if (
          filters.type !== 'Any type' &&
          p.type === filters.type
        ) {
          score += 5;
        }

        // Guest capacity match
        if (p.guests >= requestedGuests) {
          score += 4;
        } else {
          score -= 10;
        }

        return {
          ...p,
          recommendationScore: score
        };
      })
      .sort(
        (a, b) =>
          b.recommendationScore - a.recommendationScore
      )
      .slice(0, 3);
  }, [properties, filters]);

  const toggleFav = id => {
    setFavs(current =>
      current.includes(id)
        ? current.filter(x => x !== id)
        : [...current, id]
    );
  };

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={14} /> YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h1>
            Find a place<br />
            to <em>feel at home.</em>
          </h1>

          <p>
            Thoughtful stays for the way you want to travel.<br className="desktop-only" />
            Discover a space that feels like yours.
          </p>

          <div className="hero-points">
            <span><CheckCircle2 size={16} /> Handpicked stays</span>
            <span><CheckCircle2 size={16} /> Simple booking</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-photo-main">
            <img
              src={img('photo-1600210492486-724fe5c67fb0', 1100)}
              alt="Bright, welcoming modern living room"
            />
          </div>

          <div className="floating-note">
            <span className="note-icon">
              <Star size={17} fill="currentColor" />
            </span>
            <span>
              <b>Loved by guests</b>
              <small>Spaces worth coming back to</small>
            </span>
          </div>

          <div className="hero-stamp">
            STAY A LITTLE<br />
            <b>LONGER</b>
          </div>
        </div>

        <div className="search-wrap">
          <SearchBar onSearch={setFilters} />
        </div>
      </section>

      {/* SMART RECOMMENDATIONS SECTION */}
      <section className="listing-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <Sparkles size={14} /> SMART DISCOVERY
            </span>

            <h2>
              Picked for <em>you.</em>
            </h2>

            <p className="muted">
              Our smart engine finds stays worth discovering.
            </p>
          </div>
        </div>

        <div className="property-grid">
          {recommended.map(p => (
            <PropertyCard
              key={p.id}
              p={{ ...p, tag: 'Smart pick for you' }}
              fav={favs.includes(p.id)}
              onFav={toggleFav}
            />
          ))}
        </div>
      </section>

      {/* ALL PROPERTY LISTINGS */}
      <section className="listing-section" id="stays">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A GOOD PLACE TO BEGIN</span>

            <h2>
              Stays worth <em>discovering.</em>
            </h2>

            <p className="muted">
              A few places we think you'll love.
            </p>
          </div>

          <Link to="/dashboard" className="text-link">
            Your bookings <ArrowRight size={16} />
          </Link>
        </div>

        <div className="category-row">
          {categories.map(([name, Icon]) => (
            <button
              key={name}
              className={`category ${active === name ? 'selected' : ''}`}
              onClick={() => setActive(name)}
            >
              <Icon size={18} /> {name}
            </button>
          ))}
        </div>

        <div className="results-note">
          {shown.length} places to explore
          <span> · Sample listings for demonstration</span>
        </div>

        {shown.length ? (
          <div className="property-grid">
            {shown.map(p => (
              <PropertyCard
                key={p.id}
                p={p}
                fav={favs.includes(p.id)}
                onFav={toggleFav}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={28} />
            <h3>No stays found</h3>
            <p>Try another destination or category.</p>

            <button
              className="btn-secondary"
              onClick={() => {
                setFilters({
                  where: '',
                  guests: '2 guests',
                  type: 'Any type'
                });
                setActive('All stays');
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <section className="host-banner">
        <div className="host-copy">
          <span className="eyebrow">SHARE YOUR SPACE</span>

          <h2>
            Good spaces make<br />
            great <em>stories.</em>
          </h2>

          <p>
            Have a place people would love to stay?
            Start your hosting journey with HomelyHub.
          </p>

          <Link to="/host" className="btn-primary">
            Explore hosting <ArrowRight size={17} />
          </Link>
        </div>

        <img
          src={img('photo-1600607687939-ce8a6c25118c', 1000)}
          alt="Inviting modern home interior"
        />
      </section>

      <Footer />
    </>
  );
}

// --------------------------------------------------
// FOOTER
// --------------------------------------------------

function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="brand">
        <span className="brand-mark"><Home size={17} /></span>
        <span>homely<span className="brand-dark">hub</span></span>
      </Link>

      <span>Find your place. Make it yours.</span>
      <span>© 2026 HomelyHub · Demo project</span>
    </footer>
  );
}

// --------------------------------------------------
// PROPERTY DETAILS AND BOOKING
// --------------------------------------------------

function PropertyPage({ properties }) {
  const { id } = useParams();
  const p = properties.find(x => String(x.id) === String(id));
  const nav = useNavigate();

  const [guests, setGuests] = useState(2);
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [notice, setNotice] = useState('');

  if (!p) {
    return (
      <main className="page-container">
        <h2>Property not found</h2>
        <Link to="/">Return home</Link>
      </main>
    );
  }

  const days =
    checkin && checkout
      ? Math.max(
          0,
          Math.ceil(
            (new Date(checkout) - new Date(checkin)) / 86400000
          )
        )
      : 0;

  const book = () => {
    if (!checkin || !checkout || days < 1) {
      setNotice('Please choose a valid check-in and check-out date.');
      return;
    }

    if (guests > p.guests) {
      setNotice(`This property accommodates up to ${p.guests} guests.`);
      return;
    }

    const booking = {
      id: Date.now(),
      propertyId: p.id,
      checkin,
      checkout,
      guests,
      total: days * p.price,
      status: 'Requested'
    };

    const all = JSON.parse(
      localStorage.getItem('homelyhub-bookings') || '[]'
    );

    localStorage.setItem(
      'homelyhub-bookings',
      JSON.stringify([booking, ...all])
    );

    nav('/dashboard?new=1');
  };

  return (
    <>
      <main className="page-container">
        <Link to="/" className="back-link">
          <ChevronLeft size={17} /> All stays
        </Link>

        <div className="detail-heading">
          <div>
            <span className="eyebrow">{p.tag.toUpperCase()}</span>
            <h1>{p.title}</h1>

            <p className="muted">
              <MapPin size={15} /> {p.city}
              <span> · </span>
              <Star size={15} fill="currentColor" className="star-inline" />
              {p.rating} ({p.reviews} reviews)
            </p>
          </div>

          <button
            className="btn-secondary"
            onClick={() => {
              navigator.clipboard?.writeText(location.href);
              setNotice('Property link copied if clipboard access is available.');
            }}
          >
            Share property ↗
          </button>
        </div>

        <div className="detail-gallery">
          <img className="gallery-large" src={img(p.image, 1200)} alt={p.title} />
          <img src={img('photo-1600210492486-724fe5c67fb0', 700)} alt="Property interior" />
          <img src={img('photo-1600607687939-ce8a6c25118c', 700)} alt="Living space" />
          <img src={img('photo-1616486338812-3dadae4b4ace', 700)} alt="Interior details" />
          <img src={img('photo-1600566753086-00f18fb6b3ea', 700)} alt="Property room" />
        </div>

        <div className="detail-layout">
          <div className="detail-main">
            <h2>A comfortable stay hosted by {p.host}</h2>

            <p className="muted">
              {p.guests} guests · {p.beds} bedrooms · {p.beds} beds · {p.baths} bathrooms
            </p>

            <div className="detail-divider" />

            <div className="feature-row">
              <span className="feature-icon"><KeyRound /></span>
              <div>
                <b>Easy arrival</b>
                <p className="muted">Clear check-in details for a smoother stay.</p>
              </div>
            </div>

            <div className="feature-row">
              <span className="feature-icon"><ShieldCheck /></span>
              <div>
                <b>Thoughtfully listed</b>
                <p className="muted">Review property details before you request a booking.</p>
              </div>
            </div>

            <div className="detail-divider" />

            <h2>About this place</h2>
            <p className="description">{p.desc}</p>

            <h2>What this place offers</h2>

            <div className="amenity-grid">
              {p.amenities.map(a => (
                <span key={a}>
                  <CheckCircle2 size={17} /> {a}
                </span>
              ))}
              <span><Wifi size={17} /> Wifi details confirmed by host</span>
            </div>
          </div>

          <aside className="booking-card">
            <div className="booking-price">
              <b>{money(p.price)}</b> <span>/ night</span>
            </div>

            <div className="date-fields">
              <label>
                CHECK-IN
                <input
                  type="date"
                  value={checkin}
                  min={new Date().toISOString().slice(0, 10)}
                  onChange={e => {
                    setCheckin(e.target.value);
                    setNotice('');
                  }}
                />
              </label>

              <label>
                CHECK-OUT
                <input
                  type="date"
                  value={checkout}
                  min={checkin || new Date().toISOString().slice(0, 10)}
                  onChange={e => {
                    setCheckout(e.target.value);
                    setNotice('');
                  }}
                />
              </label>
            </div>

            <label className="guest-select">
              GUESTS
              <select
                value={guests}
                onChange={e => setGuests(Number(e.target.value))}
              >
                {Array.from({ length: p.guests }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1} {i === 0 ? 'guest' : 'guests'}
                  </option>
                ))}
              </select>
            </label>

            <button className="btn-primary full-width" onClick={book}>
              Request to book <ArrowRight size={17} />
            </button>

            {notice && <p className="form-notice">{notice}</p>}

            <p className="booking-small">
              No payment is collected in this demo.
            </p>

            {days > 0 && (
              <div className="cost-breakdown">
                <span>{money(p.price)} × {days} nights</span>
                <b>{money(p.price * days)}</b>
                <span>Service fee</span>
                <b>{money(0)}</b>
                <div />
                <b>Total</b>
                <b>{money(p.price * days)}</b>
              </div>
            )}
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}

// --------------------------------------------------
// BOOKINGS DASHBOARD
// --------------------------------------------------

function Dashboard({ properties }) {
  const [bookings, setBookings] = useState(() =>
    JSON.parse(localStorage.getItem('homelyhub-bookings') || '[]')
  );

  const cancel = id => {
    const next = bookings.filter(b => b.id !== id);
    setBookings(next);

    localStorage.setItem(
      'homelyhub-bookings',
      JSON.stringify(next)
    );
  };

  return (
    <>
      <main className="page-container dashboard-page">
        <span className="eyebrow">YOUR HOMELYHUB</span>
        <h1>Your bookings</h1>
        <p className="muted">Keep track of the places you've requested.</p>

        {new URLSearchParams(location.search).has('new') && (
          <div className="success-banner">
            <CheckCircle2 />
            Booking request saved on this device. This demo does not contact a real host.
          </div>
        )}

        {bookings.length === 0 ? (
          <div className="empty-state dashboard-empty">
            <CalendarCheck size={32} />
            <h3>No bookings yet</h3>
            <p>Your future favourite stay is out there.</p>
            <Link to="/" className="btn-primary">
              Explore stays <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="booking-list">
            {bookings.map(b => {
              const p = properties.find(x => x.id === b.propertyId);

              return (
                <article className="booking-item" key={b.id}>
                  <img
                    src={img(p?.image || properties[0]?.image || sampleProperties[0].image, 400)}
                    alt={p?.title || 'Property'}
                  />

                  <div className="booking-info">
                    <span className="status-pill">{b.status}</span>
                    <h3>{p?.title || 'Property'}</h3>
                    <p className="muted">
                      {b.checkin} → {b.checkout} · {b.guests} guests
                    </p>
                    <b>{money(b.total)}</b>
                  </div>

                  <button
                    className="btn-secondary cancel-btn"
                    onClick={() => cancel(b.id)}
                  >
                    <Trash2 size={15} /> Cancel request
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

// --------------------------------------------------
// DEMO LOGIN
// --------------------------------------------------

function LoginPage() {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const submit = e => {
    e.preventDefault();

    const users = JSON.parse(
      localStorage.getItem('homelyhub-users') || '[]'
    );

    if (mode === 'register') {
      if (users.some(u => u.email === email)) {
        setMessage('An account with this email already exists on this device.');
        return;
      }

      users.push({ name, email });
      localStorage.setItem('homelyhub-users', JSON.stringify(users));

      localStorage.setItem(
        'homelyhub-current-user',
        JSON.stringify({ name, email })
      );

      setMessage('Demo account created on this device!');
    } else {
      const u = users.find(u => u.email === email);

      if (!u) {
        setMessage('No demo account found for that email. Try creating an account.');
        return;
      }

      localStorage.setItem('homelyhub-current-user', JSON.stringify(u));
      setMessage(`Welcome back, ${u.name}!`);
    }
  };

  return (
    <>
      <main className="auth-page">
        <div className="auth-visual">
          <img src={img('photo-1600210492486-724fe5c67fb0', 1000)} alt="Warm home interior" />

          <div className="auth-quote">
            <span>“</span>
            <h2>Some places just<br />feel like <em>you.</em></h2>
            <p>Let's help you find yours.</p>
          </div>
        </div>

        <div className="auth-panel">
          <Link to="/" className="back-link">
            <ChevronLeft size={16} /> Back to exploring
          </Link>

          <span className="eyebrow">
            {mode === 'login' ? 'WELCOME BACK' : 'START YOUR JOURNEY'}
          </span>

          <h1>
            {mode === 'login' ? 'Good to see you.' : 'Make yourself at home.'}
          </h1>

          <p className="muted">
            {mode === 'login'
              ? 'Sign in to see your HomelyHub bookings.'
              : 'Create a demo account to get started.'}
          </p>

          <form className="auth-form" onSubmit={submit}>
            {mode === 'register' && (
              <label>
                Your name
                <input
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Enter your name"
                />
              </label>
            )}

            <label>
              Email address
              <input
                required
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>

            {mode === 'register' && (
              <p className="tiny-note">
                Demo only: passwords and real authentication are not implemented yet.
              </p>
            )}

            <button className="btn-primary full-width">
              {mode === 'login' ? 'Sign in' : 'Create account'}
              <ArrowRight size={17} />
            </button>

            {message && <p className="form-notice">{message}</p>}
          </form>

          <p className="auth-switch">
            {mode === 'login'
              ? 'New to HomelyHub?'
              : 'Already have an account?'}

            <button
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setMessage('');
              }}
            >
              {mode === 'login' ? 'Create an account' : 'Sign in'}
            </button>
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}

// --------------------------------------------------
// HOST PAGE
// --------------------------------------------------

function HostPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <main className="page-container host-page">
        <span className="eyebrow">HOST WITH HOMELYHUB</span>

        <h1>
          Turn your space into<br />
          someone's <em>favourite stay.</em>
        </h1>

        <p className="muted host-intro">
          Start with a few details about your property.
          This demo form previews the hosting journey; it doesn't publish a real listing.
        </p>

        {sent ? (
          <div className="success-banner">
            <CheckCircle2 />
            Thanks! Your demo hosting interest has been recorded on this screen.
          </div>
        ) : (
          <form
            className="host-form"
            onSubmit={e => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label>
              Property name
              <input required placeholder="e.g. The garden house" />
            </label>

            <label>
              City or location
              <input required placeholder="e.g. Noida, Uttar Pradesh" />
            </label>

            <div className="form-two">
              <label>
                Property type
                <select>
                  <option>Apartment</option>
                  <option>House</option>
                  <option>Villa</option>
                  <option>Studio</option>
                  <option>Cabin</option>
                </select>
              </label>

              <label>
                Price per night (₹)
                <input required type="number" min="1" placeholder="3500" />
              </label>
            </div>

            <label>
              Tell us about the place
              <textarea rows="4" placeholder="Share what makes it special..." />
            </label>

            <button className="btn-primary">
              Preview hosting request <ArrowRight size={17} />
            </button>
          </form>
        )}
      </main>

      <Footer />
    </>
  );
}

// --------------------------------------------------
// NOT FOUND PAGE
// --------------------------------------------------

function NotFound() {
  return (
    <main className="page-container empty-state">
      <h1>We can't find that page.</h1>
      <Link to="/" className="btn-primary">Back to HomelyHub</Link>
    </main>
  );
}

// --------------------------------------------------
// MAIN APP + MONGODB BACKEND CONNECTION
// --------------------------------------------------

export default function App() {
  const [properties, setProperties] = useState(sampleProperties);

  const [apiStatus, setApiStatus] = useState(
    'Connecting to MongoDB...'
  );

  useEffect(() => {
    fetch('https://homelyhubnew.onrender.com/api/properties')
      .then(response => {
        if (!response.ok) {
          throw new Error('Backend connection failed');
        }

        return response.json();
      })
      .then(data => {
        if (!Array.isArray(data.properties)) {
          throw new Error('Invalid properties response');
        }

        const formattedProperties = data.properties.map((p, index) => ({
          id: Number(p.id) || index + 1,
          title: p.title || 'HomelyHub property',
          city: p.location || p.city || 'India',
          type: p.type || 'Apartment',
          price: Number(p.pricePerNight || p.price || 0),
          rating: Number(p.rating) || 4.8,
          reviews: Number(p.reviews) || 0,
          beds: Number(p.bedrooms || p.beds) || 1,
          baths: Number(p.bathrooms || p.baths) || 1,
          guests: Number(p.guests) || Math.max(2, Number(p.bedrooms) * 2 || 2),
          tag: 'Available on HomelyHub',
          image: p.image || 'photo-1600210492486-724fe5c67fb0',
          desc: p.description || 'A comfortable property listed on HomelyHub.',
          amenities: p.amenities || ['Wifi', 'Kitchen'],
          host: p.host || 'HomelyHub',
          color: '#e8e6d8'
        }));

        setProperties(formattedProperties);
        setApiStatus('MongoDB connected successfully!');
      })
      .catch(error => {
        console.error('API Error:', error);
        setApiStatus('Backend unavailable. Showing demo properties.');
      });
  }, []);

  return (
    <>
      <div
        style={{
          padding: '10px',
          textAlign: 'center',
          background: '#e8f5e9',
          color: '#245b35',
          fontSize: '14px'
        }}
      >
        Backend status: {apiStatus}
      </div>

      <Header />

      <Routes>
        <Route
          path="/"
          element={<HomePage properties={properties} />}
        />

        <Route
          path="/property/:id"
          element={<PropertyPage properties={properties} />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard properties={properties} />}
        />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/host" element={<HostPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Assistant properties={properties} />
    </>
  );
}


