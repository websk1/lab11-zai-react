import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Sets() {
  const [sets, setSets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/sets')
      .then((res) => {
        if (!res.ok) throw new Error('Nie udało się pobrać zestawów.');
        return res.json();
      })
      .then(setSets)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="status">Ładowanie zestawów…</p>;
  if (error) return <p className="status error">{error}</p>;

  return (
    <section className="page sets-page">
      <h1>Zestawy</h1>
      {sets.length === 0 ? (
        <p>Brak zestawów w katalogu media.</p>
      ) : (
        <div className="sets-grid">
          {sets.map((set) => (
            <article key={set.id} className="set-tile">
              <h2 className="set-id">{set.id}</h2>
              {set.previewUrl ? (
                <img src={set.previewUrl} alt={`Zestaw ${set.id}`} className="set-preview" />
              ) : (
                <div className="set-preview set-preview--placeholder">Brak podglądu</div>
              )}
              <div className="set-links">
                {set.hasParts ? (
                  <Link to={`/parts/${set.id}`}>Lista części</Link>
                ) : (
                  <span className="link-disabled">Lista części (brak CSV)</span>
                )}
                {set.instructionUrl ? (
                  <a href={set.instructionUrl} target="_blank" rel="noreferrer">
                    Instrukcja
                  </a>
                ) : (
                  <span className="link-disabled">Instrukcja (brak PDF)</span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
