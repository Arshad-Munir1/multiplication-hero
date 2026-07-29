import { useState } from 'react';
import { DIFFICULTIES } from '../../game/difficultyConfig';
import Button from '../shared/Button';

export default function DifficultySelect({ onStart, onBack }) {
  const [selected, setSelected] = useState('medium');

  return (
    <div className="screen">
      <h1 className="title" style={{ fontSize: '1.8rem' }}>
        Choose difficulty
      </h1>
      <div className="difficulty-grid">
        {Object.entries(DIFFICULTIES).map(([key, config]) => (
          <button
            key={key}
            type="button"
            className={`difficulty-card${selected === key ? ' selected' : ''}`}
            onClick={() => setSelected(key)}
          >
            <span className="name">{config.label}</span>
            <span className="desc">{config.description}</span>
          </button>
        ))}
      </div>
      <div className="button-stack">
        <Button variant="primary" full onClick={() => onStart(selected)}>
          Start
        </Button>
        <Button variant="secondary" full onClick={onBack}>
          Back
        </Button>
      </div>
    </div>
  );
}
