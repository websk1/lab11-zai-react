import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function PartsIndex() {
  const [sets, setSets] = useState([]);

  useEffect(() => {
    fetch('/api/sets')
      .then((res) => res.json())
      .then((data) => setSets(data.filter((s) => s.hasParts)));
  }, []);

  return (
    <section className="page">
      <h1>Części</h1>
      <p>Wybierz zestaw z listą części (CSV):</p>
      <ul className="parts-picker">
        {sets.map((s) => (
          <li key={s.id}>
            <Link to={`/parts/${s.id}`}>Zestaw {s.id}</Link>
          </li>
        ))}
      </ul>
      {sets.length === 0 && <p>Brak zestawów z plikiem parts.csv.</p>}
    </section>
  );
}
