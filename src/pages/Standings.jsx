import React from 'react';

const driverStandings = [
  { pos: 1,  name: 'Kimi Antonelli',    nat: 'Italian',       team: 'Mercedes',       pts: 131, bold: true },
  { pos: 2,  name: 'George Russell',    nat: 'British',       team: 'Mercedes',       pts: 88,  bold: true },
  { pos: 3,  name: 'Charles Leclerc',   nat: 'Monegasque',    team: 'Ferrari',        pts: 75,  bold: true },
  { pos: 4,  name: 'Lewis Hamilton',    nat: 'British',       team: 'Ferrari',        pts: 72 },
  { pos: 5,  name: 'Lando Norris',      nat: 'British',       team: 'McLaren',        pts: 58 },
  { pos: 6,  name: 'Oscar Piastri',     nat: 'Australian',    team: 'McLaren',        pts: 48 },
  { pos: 7,  name: 'Max Verstappen',    nat: 'Dutch',         team: 'Red Bull Racing',pts: 43 },
  { pos: 8,  name: 'Pierre Gasly',      nat: 'French',        team: 'Alpine',         pts: 20 },
  { pos: 9,  name: 'Oliver Bearman',    nat: 'British',       team: 'Haas',           pts: 18 },
  { pos: 10, name: 'Liam Lawson',       nat: 'New Zealander', team: 'Racing Bulls',   pts: 16 },
  { pos: 11, name: 'Franco Colapinto',  nat: 'Argentinian',   team: 'Alpine',         pts: 15 },
  { pos: 12, name: 'Isack Hadjar',      nat: 'French',        team: 'Red Bull Racing',pts: 14 },
  { pos: 13, name: 'Carlos Sainz',      nat: 'Spanish',       team: 'Williams',       pts: 6 },
  { pos: 14, name: 'Arvid Lindblad',    nat: 'British',       team: 'Racing Bulls',   pts: 5 },
  { pos: 15, name: 'Gabriel Bortoleto', nat: 'Brazilian',     team: 'Audi',           pts: 2 },
  { pos: 16, name: 'Esteban Ocon',      nat: 'French',        team: 'Haas',           pts: 1 },
  { pos: 17, name: 'Alex Albon',        nat: 'Thai',          team: 'Williams',       pts: 1 },
  { pos: 18, name: 'Nico Hülkenberg',   nat: 'German',        team: 'Audi',           pts: 0 },
  { pos: 19, name: 'Valtteri Bottas',   nat: 'Finnish',       team: 'Cadillac',       pts: 0 },
  { pos: 20, name: 'Sergio Pérez',      nat: 'Mexican',       team: 'Cadillac',       pts: 0 },
  { pos: 21, name: 'Lance Stroll',      nat: 'Canadian',      team: 'Aston Martin',   pts: 0 },
  { pos: 22, name: 'Fernando Alonso',   nat: 'Spanish',       team: 'Aston Martin',   pts: 0 },
];

const constructorStandings = [
  { pos: 1,  team: 'Mercedes',       pts: 219, bold: true },
  { pos: 2,  team: 'Ferrari',        pts: 147, bold: true },
  { pos: 3,  team: 'McLaren',        pts: 106 },
  { pos: 4,  team: 'Red Bull Racing',pts: 57 },
  { pos: 5,  team: 'Alpine',         pts: 35 },
  { pos: 6,  team: 'Racing Bulls',   pts: 21 },
  { pos: 7,  team: 'Haas',           pts: 19 },
  { pos: 8,  team: 'Williams',       pts: 7 },
  { pos: 9,  team: 'Audi',           pts: 2 },
  { pos: 10, team: 'Cadillac',       pts: 0 },
  { pos: 11, team: 'Aston Martin',   pts: 0 },
];

const Standings = () => {
  return (
    <div className="standings-page">

      <section className="standings-section">
        <h2>2026 Drivers Championship</h2>
        <table>
          <caption>Formula 1 Drivers Championship Standings — 2026 Season (After Round 5 — Canada)</caption>
          <thead>
            <tr>
              <th>Position</th>
              <th>Driver</th>
              <th>Nationality</th>
              <th>Team</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {driverStandings.map((d) => (
              <tr key={d.pos}>
                <td>{d.pos}</td>
                <td>{d.bold ? <b>{d.name}</b> : d.name}</td>
                <td>{d.nat}</td>
                <td>{d.team}</td>
                <td>{d.bold ? <b>{d.pts}</b> : d.pts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="standings-section">
        <h2>2026 Constructors Championship</h2>
        <table>
          <caption>Formula 1 Constructors Championship Standings — 2026 Season (After Round 5 — Canada)</caption>
          <thead>
            <tr>
              <th>Position</th>
              <th>Team</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {constructorStandings.map((c) => (
              <tr key={c.pos}>
                <td>{c.pos}</td>
                <td>{c.bold ? <b>{c.team}</b> : c.team}</td>
                <td>{c.bold ? <b>{c.pts}</b> : c.pts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

    </div>
  );
};

export default Standings;
