import { useEffect, useState } from 'react';

export default function Faq({ selectedId, onSelect }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/faq')
      .then((res) => res.json())
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  const selected = items.find((i) => i.id === selectedId) ?? items[0];

  if (loading) return <p>Ładowanie FAQ…</p>;

  return (
    <div className="faq">
      <h2>Tematy pomocy</h2>
      <ol className="faq-list">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={item.id === selected?.id ? 'faq-item active' : 'faq-item'}
              onClick={() => onSelect(item.id)}
            >
              {item.question}
            </button>
          </li>
        ))}
      </ol>
      {selected && (
        <div className="faq-answer">
          <h3>{selected.question}</h3>
          <p>{selected.answer}</p>
        </div>
      )}
    </div>
  );
}
