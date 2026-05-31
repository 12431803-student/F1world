import React from 'react';
import { Link } from 'react-router-dom';

const stats = [
  { value: '24', label: 'Races Per Season' },
  { value: '22', label: 'Drivers on the Grid' },
  { value: '11', label: 'Competing Teams' },
  { value: '75', label: 'Years of F1 History' },
];

const Home = () => {
  return (
    <>
      {/* Hero */}
      <section className="hero" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/A224486_web_2880.jpg)` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Welcome to F1 World</h1>
          <p>Experience the Thrill of Formula 1 Racing</p>
          <Link to="/teams" className="btn-f1">Explore Teams</Link>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <h2>Formula 1 By The Numbers</h2>
        <div className="stats-grid">
          {stats.map((s) => (
            <div className="stat-box" key={s.label}>
              <h3>{s.value}</h3>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="about-section">
        <h2>About F1 World</h2>
        <p>
          F1 World is your ultimate destination for everything Formula 1. From the roar of
          the engines on the starting grid to the drama of the final lap, we cover it all —
          teams, drivers, standings, and the history that makes this sport legendary.
        </p>
        <p>
          Whether you're a lifelong fan or just discovering the sport, dive into our
          comprehensive coverage of the 2026 season and beyond.
        </p>
        <Link to="/standings" className="btn-f1">View 2026 Standings</Link>
      </section>
    </>
  );
};

export default Home;
