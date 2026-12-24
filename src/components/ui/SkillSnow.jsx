import { useState } from 'react';
import { portfolioData } from '../../data/portfolioData';

const random = (min, max) => min + Math.random() * (max - min);

const SkillSnow = () => {
  // generated once, so positions don't jump on re-render
  const [flakes] = useState(() =>
    portfolioData.skills.map(({ name, icon }) => ({
      name,
      // drop colour classes so every icon is white
      icon: icon
        .split(' ')
        .filter((c) => c !== 'colored' && !c.startsWith('text-'))
        .join(' '),
      left: random(0, 92),
      duration: random(8, 18),
      delay: -random(0, 18),
      size: random(20, 40),
      rest: random(5, 90),
    }))
  );

  return (
    <div className="skill-snow">
      {flakes.map((f) => (
        <div
          key={f.name}
          className="skill-flake"
          style={{
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--rest': `${f.rest}%`,
          }}
        >
          <span style={{ left: `${f.left}%`, fontSize: f.size }}>
            <i className={f.icon} />
            <small>{f.name}</small>
          </span>
        </div>
      ))}
    </div>
  );
};

export default SkillSnow;
