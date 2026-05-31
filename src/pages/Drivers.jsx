import React, { useState } from 'react';

const drivers = [
  { id: 'hamilton',   name: 'Lewis Hamilton',   desc: 'Seven-time world champion; now leading the charge for the Scuderia.',              nationality: 'British',        wins: 105, color: '#00d2be', url: 'https://www.formula1.com/en/drivers/lewis-hamilton' },
  { id: 'leclerc',    name: 'Charles Leclerc',  desc: "The \"Prince of Monaco\" and Ferrari's home-grown title hopeful.",                nationality: 'Monegasque',     wins: 8,   color: '#cc0000', url: 'https://www.formula1.com/en/drivers/charles-leclerc' },
  { id: 'verstappen', name: 'Max Verstappen',   desc: 'Three-time champion spearheading the new Red Bull-Ford engine era.',              nationality: 'Dutch',          wins: 71,  color: '#1e41ff', url: 'https://www.formula1.com/en/drivers/max-verstappen' },
  { id: 'hadjar',     name: 'Isack Hadjar',     desc: 'The latest Red Bull academy graduate to earn a top-tier seat.',                  nationality: 'French',         wins: 0,   color: '#1e41ff', url: 'https://www.formula1.com/en/drivers/isack-hadjar' },
  { id: 'norris',     name: 'Lando Norris',     desc: "The defending 2025 World Champion and leader of the papaya squad.",              nationality: 'British',        wins: 11,  color: '#ff8000', url: 'https://www.formula1.com/en/drivers/lando-norris' },
  { id: 'piastri',    name: 'Oscar Piastri',    desc: "A calm and clinical race winner who pushed the title fight to the end in '25.",  nationality: 'Australian',     wins: 4,   color: '#ff8000', url: 'https://www.formula1.com/en/drivers/oscar-piastri' },
  { id: 'russell',    name: 'George Russell',   desc: "The established leader at Mercedes seeking to reclaim the Silver Arrows' glory.", nationality: 'British',       wins: 4,   color: '#00d2be', url: 'https://www.formula1.com/en/drivers/george-russell' },
  { id: 'antonelli',  name: 'Kimi Antonelli',   desc: 'The teenage sensation who took his maiden win earlier this season in China.',    nationality: 'Italian',        wins: 4,   color: '#00d2be', url: 'https://www.formula1.com/en/drivers/kimi-antonelli' },
  { id: 'alonso',     name: 'Fernando Alonso',  desc: 'The ageless veteran, now partnered with Honda power once again.',               nationality: 'Spanish',        wins: 32,  color: '#006f62', url: 'https://www.formula1.com/en/drivers/fernando-alonso' },
  { id: 'stroll',     name: 'Lance Stroll',     desc: 'A consistent podium contender and a key fixture of the Silverstone team.',      nationality: 'Canadian',       wins: 0,   color: '#006f62', url: 'https://www.formula1.com/en/drivers/lance-stroll' },
  { id: 'bottas',     name: 'Valtteri Bottas',  desc: "Brings veteran experience to lead the American newcomer's debut season.",       nationality: 'Finnish',        wins: 10,  color: '#bb0000', url: 'https://www.formula1.com/en/drivers/valtteri-bottas' },
  { id: 'perez',      name: 'Sergio Pérez',     desc: 'The "Minister of Defense" returning to the grid to bolster Cadillac.',         nationality: 'Mexican',        wins: 6,   color: '#cc0033', url: 'https://www.formula1.com/en/drivers/sergio-perez' },
  { id: 'hulkenberg',name: 'Nico Hülkenberg',   desc: 'Leading the transition as Sauber becomes the Audi works team.',                nationality: 'German',         wins: 0,   color: '#bb0000', url: 'https://www.formula1.com/en/drivers/nico-hulkenberg' },
  { id: 'bortoleto',  name: 'Gabriel Bortoleto',desc: "Brazil's newest star making his mark in the high-tech Audi project.",          nationality: 'Brazilian',      wins: 0,   color: '#bb0000', url: 'https://www.formula1.com/en/drivers/gabriel-bortoleto' },
  { id: 'sainz',      name: 'Carlos Sainz',     desc: 'The "Smooth Operator" bringing race-winning pedigree to Grove.',               nationality: 'Spanish',        wins: 4,   color: '#005aff', url: 'https://www.formula1.com/en/drivers/carlos-sainz' },
  { id: 'albon',      name: 'Alex Albon',       desc: "The core of Williams' resurgence, known for exceptional tire management.",      nationality: 'Thai',           wins: 0,   color: '#005aff', url: 'https://www.formula1.com/en/drivers/alex-albon' },
  { id: 'gasly',      name: 'Pierre Gasly',     desc: 'The heartbeat of the French squad, chasing consistent podiums.',               nationality: 'French',         wins: 1,   color: '#0090ff', url: 'https://www.formula1.com/en/drivers/pierre-gasly' },
  { id: 'colapinto',  name: 'Franco Colapinto', desc: 'The exciting Argentinian talent taking a permanent seat with Alpine.',          nationality: 'Argentinian',    wins: 0,   color: '#0090ff', url: 'https://www.formula1.com/en/drivers/franco-colapinto' },
  { id: 'ocon',       name: 'Esteban Ocon',     desc: "Providing the speed and grit for Haas's new partnership with Toyota.",         nationality: 'French',         wins: 1,   color: '#ffffff', url: 'https://www.formula1.com/en/drivers/esteban-ocon' },
  { id: 'bearman',    name: 'Oliver Bearman',   desc: 'British rising star and a standout rookie in the 2026 field.',                 nationality: 'British',        wins: 0,   color: '#ffffff', url: 'https://www.formula1.com/en/drivers/oliver-bearman' },
  { id: 'lawson',     name: 'Liam Lawson',      desc: 'The tenacious Kiwi finally securing his long-term future on the grid.',        nationality: 'New Zealander',  wins: 0,   color: '#1e41ff', url: 'https://www.formula1.com/en/drivers/liam-lawson' },
  { id: 'lindblad',   name: 'Arvid Lindblad',   desc: 'The youngest driver on the 2026 grid, a high-potential Red Bull junior.',     nationality: 'British',        wins: 0,   color: '#1e41ff', url: 'https://www.formula1.com/en/drivers/arvid-lindblad' },
];

const DriverCard = ({ driver }) => {
  const [hovered, setHovered] = useState(false);

  const cardStyle = hovered
    ? { backgroundImage: `url(/${driver.id}.jpg)`, borderColor: driver.color }
    : {};

  return (
    <div
      className="driver-card"
      style={cardStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <h3>
        <a href={driver.url} target="_blank" rel="noreferrer">{driver.name}</a>
      </h3>
      <p>{driver.desc}</p>
      <p><b>Nationality:</b> {driver.nationality}</p>
      <p><b>Wins:</b> {driver.wins}</p>
    </div>
  );
};

const Drivers = () => {
  return (
    <section className="drivers-section">
      <h2>Top Drivers</h2>
      <div className="drivers-grid">
        {drivers.map((driver) => (
          <DriverCard key={driver.id} driver={driver} />
        ))}
      </div>
    </section>
  );
};

export default Drivers;
