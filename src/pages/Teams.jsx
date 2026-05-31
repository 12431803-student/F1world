import React, { useState } from 'react';

const teams = [
  { id: 'ferrari',     name: 'Ferrari',          desc: 'A legacy of excellence and the most iconic name in motorsport.',              base: 'Maranello, Italy',    titles: 16, color: '#cc0000', url: 'https://www.formula1.com/en/teams/ferrari' },
  { id: 'mclaren',    name: 'McLaren',           desc: 'The defending champions, continuing a storied history of innovation.',       base: 'Woking, UK',          titles: 10, color: '#ff8000', url: 'https://www.formula1.com/en/teams/mclaren' },
  { id: 'williams',   name: 'Williams',          desc: "One of the sport's legendary independent teams returning to the front.",      base: 'Grove, UK',           titles: 9,  color: '#005aff', url: 'https://www.formula1.com/en/teams/williams' },
  { id: 'mercedes',   name: 'Mercedes',          desc: 'Combining German engineering with a relentless pursuit of victory.',         base: 'Brackley, UK',        titles: 8,  color: '#00d2be', url: 'https://www.formula1.com/en/teams/mercedes' },
  { id: 'redbull',    name: 'Red Bull Racing',   desc: 'Mastering speed and strategy with their own Ford-backed power units.',       base: 'Milton Keynes, UK',   titles: 6,  color: '#1e41ff', url: 'https://www.formula1.com/en/teams/red-bull-racing' },
  { id: 'audi',       name: 'Audi',              desc: 'A new era for German engineering as the works team enters the fray.',        base: 'Neuburg, Germany',    titles: 0,  color: '#bb0000', url: 'https://www.formula1.com/en/teams/audi' },
  { id: 'astonmartin',name: 'Aston Martin',      desc: 'Redefining British luxury on the track with Honda power.',                  base: 'Silverstone, UK',     titles: 0,  color: '#006f62', url: 'https://www.formula1.com/en/teams/aston-martin' },
  { id: 'alpine',     name: 'Alpine',            desc: 'The pride of French racing, focused on agility and technical mastery.',     base: 'Enstone, UK',         titles: 0,  color: '#0090ff', url: 'https://www.formula1.com/en/teams/alpine' },
  { id: 'racingbulls',name: 'Racing Bulls',      desc: 'The training ground for champions, pushing the limits of performance.',     base: 'Faenza, Italy',       titles: 0,  color: '#1e41ff', url: 'https://www.formula1.com/en/teams/rb' },
  { id: 'haas',       name: 'Haas',              desc: "America's team, utilizing strategic global partnerships for success.",       base: 'Kannapolis, USA',     titles: 0,  color: '#ffffff', url: 'https://www.formula1.com/en/teams/haas' },
  { id: 'cadillac',   name: 'Cadillac',          desc: 'The 11th entry, bringing American prestige to the global grid.',            base: 'Charlotte, USA',      titles: 0,  color: '#cc0033', url: 'https://www.formula1.com/en/teams/cadillac' },
];

const TeamCard = ({ team }) => {
  const [hovered, setHovered] = useState(false);

  const cardStyle = hovered
    ? { backgroundImage: `url(/${team.id}.jpg)`, borderColor: team.color }
    : {};

  return (
    <div
      className="team-card"
      style={cardStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <h3>
        <a href={team.url} target="_blank" rel="noreferrer">{team.name}</a>
      </h3>
      <p>{team.desc}</p>
      <p><b>Base:</b> {team.base}</p>
      <p><b>Championships:</b> {team.titles}</p>
    </div>
  );
};

const Teams = () => {
  return (
    <section className="teams-section">
      <h2>F1 Teams</h2>
      <div className="teams-grid">
        {teams.map((team) => (
          <TeamCard key={team.id} team={team} />
        ))}
      </div>
    </section>
  );
};

export default Teams;
