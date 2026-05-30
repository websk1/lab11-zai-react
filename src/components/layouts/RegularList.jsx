import ListItem from './ListItem.jsx';

export default function RegularList({ parts, onDecrease, onIncrease }) {
  return (
    <div className="regular-list">
      <div className="regular-list__header" role="rowheader">
        <span>Obraz</span>
        <span>Nazwa / Numer</span>
        <span>Ilość</span>
        <span>Cena</span>
        <span>Wartość</span>
      </div>
      <div className="regular-list__body">
        {parts.length === 0 ? (
          <p className="empty-list">Brak części do wyświetlenia.</p>
        ) : (
          parts.map((part) => (
            <ListItem
              key={part.elementId}
              part={part}
              onDecrease={onDecrease}
              onIncrease={onIncrease}
            />
          ))
        )}
      </div>
    </div>
  );
}
