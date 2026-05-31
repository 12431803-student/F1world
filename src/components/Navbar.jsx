import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-md navbar-dark main-nav">
      <div className="container-fluid">

        <Link to="/" className="navbar-brand">
          <img src="/pngegg.png" width="45" height="45" alt="F1 Logo" />
          &nbsp;World
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarLinks"
          aria-controls="navbarLinks"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarLinks">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/teams" className="nav-link">Teams</Link>
            </li>
            <li className="nav-item">
              <Link to="/drivers" className="nav-link">Drivers</Link>
            </li>
            <li className="nav-item">
              <Link to="/standings" className="nav-link">Standings</Link>
            </li>
            <li className="nav-item">
              <Link to="/contact" className="nav-link">Contact</Link>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
