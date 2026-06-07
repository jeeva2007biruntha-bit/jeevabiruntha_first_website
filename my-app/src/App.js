import { useMemo, useState } from 'react';
import './App.css';

const categories = [
  { name: 'Pizza', color: '#F97316' },
  { name: 'Biryani', color: '#F43F5E' },
  { name: 'Sushi', color: '#22C55E' },
  { name: 'Burgers', color: '#FBBF24' },
  { name: 'Desserts', color: '#8B5CF6' },
  { name: 'Drinks', color: '#0EA5E9' },
];

const foodItems = [
  {
    title: 'Margherita Pizza',
    description: 'Classic tomato, mozzarella, basil.',
    tag: 'Pizza',
    image:
      'https://images.unsplash.com/photo-1601924582975-4da66f12cbce?auto=format&fit=crop&w=900&q=80',
    rating: 4.8,
  },
  {
    title: 'Sizzling Chicken Biryani',
    description: 'Aromatic spices, saffron rice, tender chicken.',
    tag: 'Biryani',
    image:
      'https://images.unsplash.com/photo-1603297635361-879f2d6f7fd3?auto=format&fit=crop&w=900&q=80',
    rating: 4.9,
  },
  {
    title: 'Salmon Sushi Platter',
    description: 'Fresh salmon, rice, wasabi and ginger.',
    tag: 'Sushi',
    image:
      'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=80',
    rating: 4.7,
  },
  {
    title: 'Loaded Veg Burger',
    description: 'Crispy patty, cheese, jalapeños, sauces.',
    tag: 'Burgers',
    image:
      'https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=900&q=80',
    rating: 4.5,
  },
  {
    title: 'Chocolate Lava Cake',
    description: 'Warm cake with a molten chocolate core.',
    tag: 'Desserts',
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80',
    rating: 4.9,
  },
  {
    title: 'Mango Smoothie',
    description: 'Creamy tropical drink with fresh mango.',
    tag: 'Drinks',
    image:
      'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=80',
    rating: 4.6,
  },
];

const topRestaurants = [
  {
    name: 'Spice Route',
    cuisine: 'Indian',
    badge: 'Best Seller',
    image:
      'https://images.unsplash.com/photo-1555992336-03a23c5bdb58?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Neon Sushi',
    cuisine: 'Japanese',
    badge: 'Premium',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Urban Grill',
    cuisine: 'Fast Food',
    badge: 'Trending',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
  },
];

function App() {
  const [view, setView] = useState('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPhone, setRegisterPhone] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [userName, setUserName] = useState('Food Lover');
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const visibleItems = useMemo(() => {
    return foodItems.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.tag === activeCategory;
      const matchesSearch =
        search.trim() === '' ||
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const handleLogin = (event) => {
    event.preventDefault();
    setUserName(loginEmail.split('@')[0] || 'Food Lover');
    setView('home');
  };

  const handleRegister = (event) => {
    event.preventDefault();
    setUserName(registerName || 'Food Lover');
    setView('otp');
  };

  const handleOtpVerify = (event) => {
    event.preventDefault();
    setView('home');
  };

  const renderHeader = () => (
    <header className="nav-bar">
      <div>
        <span className="brand">ZomoGo</span>
        <p className="brand-tag">Modern food delivery dashboard</p>
      </div>
      <div className="nav-actions">
        {view !== 'login' && view !== 'register' && view !== 'otp' && (
          <>
            <button className="ghost-btn" onClick={() => setView('home')}>
              Home
            </button>
            <button className="ghost-btn" onClick={() => setView('dashboard')}>
              Dashboard
            </button>
          </>
        )}
        {view === 'login' && (
          <button className="ghost-btn" onClick={() => setView('register')}>
            Create account
          </button>
        )}
        {view === 'register' && (
          <button className="ghost-btn" onClick={() => setView('login')}>
            Back to login
          </button>
        )}
      </div>
    </header>
  );

  return (
    <div className="App">
      {renderHeader()}
      {view === 'login' && (
        <main className="auth-shell">
          <section className="auth-panel">
            <div className="eyebrow">Login</div>
            <h1>Welcome back</h1>
            <p>Sign in to access your dashboard, favorites, and food orders.</p>
            <form className="auth-form" onSubmit={handleLogin}>
              <label>
                Email address
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(event) => setLoginEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(event) => setLoginPassword(event.target.value)}
                  placeholder="••••••••"
                  required
                />
              </label>
              <button type="submit" className="primary-btn">
                Sign in
              </button>
            </form>
            <div className="auth-footer">
              <p>New to ZomoGo? Create an account to order food instantly.</p>
              <button className="link-btn" onClick={() => setView('register')}>
                Register now
              </button>
            </div>
          </section>
          <aside className="auth-aside">
            <div className="stat-card">
              <span>50K+</span>
              <p>Happy food lovers</p>
            </div>
            <div className="stat-card">
              <span>120+</span>
              <p>Restaurants live</p>
            </div>
            <div className="hero-image" />
          </aside>
        </main>
      )}

      {view === 'register' && (
        <main className="auth-shell">
          <section className="auth-panel">
            <div className="eyebrow">Create account</div>
            <h1>Join ZomoGo</h1>
            <p>Register with your details and verify by OTP to get started.</p>
            <form className="auth-form" onSubmit={handleRegister}>
              <label>
                Full name
                <input
                  type="text"
                  value={registerName}
                  onChange={(event) => setRegisterName(event.target.value)}
                  placeholder="John Doe"
                  required
                />
              </label>
              <label>
                Email address
                <input
                  type="email"
                  value={registerEmail}
                  onChange={(event) => setRegisterEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label>
                Phone number
                <input
                  type="tel"
                  value={registerPhone}
                  onChange={(event) => setRegisterPhone(event.target.value)}
                  placeholder="+91 98765 43210"
                  required
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  value={registerPassword}
                  onChange={(event) => setRegisterPassword(event.target.value)}
                  placeholder="Create password"
                  required
                />
              </label>
              <button type="submit" className="primary-btn">
                Send OTP
              </button>
            </form>
            <div className="auth-footer">
              <p>Already have an account?</p>
              <button className="link-btn" onClick={() => setView('login')}>
                Sign in
              </button>
            </div>
          </section>
          <aside className="auth-aside auth-aside-register">
            <div className="stat-card">
              <span>Fast</span>
              <p>OTP verification in seconds</p>
            </div>
            <div className="stat-card">
              <span>Secure</span>
              <p>Protected profile and order history</p>
            </div>
            <div className="hero-image hero-image-register" />
          </aside>
        </main>
      )}

      {view === 'otp' && (
        <main className="auth-shell otp-shell">
          <section className="auth-panel">
            <div className="eyebrow">OTP verification</div>
            <h1>Enter verification code</h1>
            <p>We sent a 6-digit code to your mobile number. Enter it below to continue.</p>
            <form className="auth-form" onSubmit={handleOtpVerify}>
              <label>
                OTP code
                <input
                  type="text"
                  value={otpCode}
                  onChange={(event) => setOtpCode(event.target.value)}
                  placeholder="123456"
                  maxLength={6}
                  required
                />
              </label>
              <button type="submit" className="primary-btn">
                Verify OTP
              </button>
            </form>
            <div className="auth-footer small-footer">
              <p>Didn't receive the code?</p>
              <button className="link-btn" onClick={() => setView('register')}>
                Resend OTP
              </button>
            </div>
          </section>
        </main>
      )}

      {view === 'home' && (
        <main className="workspace-shell">
          <section className="hero-card">
            <div>
              <p className="eyebrow">Welcome back, {userName}</p>
              <h1>Discover delicious food near you</h1>
              <p>
                Browse top restaurants, explore cuisines, and order your favorite
                meals with a modern experience.
              </p>
            </div>
            <div className="hero-actions">
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search for biryani, pizza, desserts..."
              />
              <button className="primary-btn" onClick={() => setView('dashboard')}>
                Go to dashboard
              </button>
            </div>
          </section>

          <section className="category-grid">
            <button
              className={`category-pill ${activeCategory === 'All' ? 'active' : ''}`}
              onClick={() => setActiveCategory('All')}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category.name}
                className={`category-pill ${activeCategory === category.name ? 'active' : ''}`}
                style={{ borderColor: category.color }}
                onClick={() => setActiveCategory(category.name)}
              >
                {category.name}
              </button>
            ))}
          </section>

          <section className="card-grid">
            {visibleItems.map((item) => (
              <article key={item.title} className="food-card">
                <div className="food-card-image" style={{ backgroundImage: `url(${item.image})` }}>
                  <span>{item.tag}</span>
                </div>
                <div className="food-card-body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="food-meta">
                    <span>★ {item.rating}</span>
                    <button className="pill-btn">Order now</button>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <section className="restaurant-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Trending spots</p>
                <h2>Top-rated restaurants</h2>
              </div>
              <button className="ghost-btn" onClick={() => setView('dashboard')}>
                View dashboard
              </button>
            </div>
            <div className="restaurant-grid">
              {topRestaurants.map((restaurant) => (
                <article key={restaurant.name} className="restaurant-card">
                  <div
                    className="restaurant-image"
                    style={{ backgroundImage: `url(${restaurant.image})` }}
                  >
                    <span>{restaurant.badge}</span>
                  </div>
                  <div className="restaurant-info">
                    <h3>{restaurant.name}</h3>
                    <p>{restaurant.cuisine}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      )}

      {view === 'dashboard' && (
        <main className="dashboard-shell">
          <section className="dashboard-top">
            <div>
              <p className="eyebrow">Dashboard</p>
              <h1>Your food analytics</h1>
              <p>View order insights, live cuisine trends, and all food categories in one place.</p>
            </div>
            <div className="stats-row">
              <div className="stat-card dashboard-stat">
                <span>342</span>
                <p>Orders placed</p>
              </div>
              <div className="stat-card dashboard-stat">
                <span>89%</span>
                <p>Delivery success</p>
              </div>
              <div className="stat-card dashboard-stat">
                <span>24</span>
                <p>Active promos</p>
              </div>
            </div>
          </section>

          <section className="dashboard-grid">
            <article className="overview-card">
              <h2>Popular cuisine categories</h2>
              <p>Fuel your next meal with fast insights into trending food types.</p>
              <div className="chips-wrap">
                {categories.map((category) => (
                  <span key={category.name} className="chip" style={{ background: `${category.color}22`, color: category.color }}>
                    {category.name}
                  </span>
                ))}
              </div>
            </article>

            <article className="overview-card sales-card">
              <div className="card-header">
                <h2>Top dishes right now</h2>
                <span>Updated</span>
              </div>
              <ul className="dish-list">
                {foodItems.map((item) => (
                  <li key={item.title}>
                    <span>{item.title}</span>
                    <strong>★ {item.rating}</strong>
                  </li>
                ))}
              </ul>
            </article>

            <article className="overview-card full-card">
              <h2>All food types</h2>
              <div className="food-type-grid">
                {['Pizza', 'Biryani', 'Sushi', 'Burgers', 'Desserts', 'Drinks'].map((type) => (
                  <div key={type} className="food-type-pill">
                    <span>{type}</span>
                  </div>
                ))}
              </div>
            </article>
          </section>
        </main>
      )}
    </div>
  );
}

export default App;
