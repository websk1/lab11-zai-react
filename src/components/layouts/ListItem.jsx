export default function ListItem({ part, onDecrease, onIncrease }) {
  return (
    <div className="list-item" role="row">
      <div className="list-item__cell list-item__image">
        {part.image ? (
          <img src={part.image} alt={part.name} width={64} height={64} />
        ) : (
          <span className="img-placeholder">—</span>
        )}
      </div>
      <div className="list-item__cell list-item__name">
        <strong>{part.name}</strong>
        <div className="list-item__id">Numer: {part.elementId}</div>
      </div>
      <div className="list-item__cell list-item__qty">
        <button type="button" onClick={() => onDecrease(part.elementId)} aria-label="Zmniejsz">
          −
        </button>
        <span className="qty-value">[{part.quantity}]</span>
        <button type="button" onClick={() => onIncrease(part.elementId)} aria-label="Zwiększ">
          +
        </button>
      </div>
      <div className="list-item__cell list-item__price">
        {part.unitPrice.toFixed(2)} PLN
      </div>
      <div className="list-item__cell list-item__value">
        {part.value.toFixed(2)} PLN
      </div>
    </div>
  );
}
