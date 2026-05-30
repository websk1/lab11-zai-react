import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import RegularList from '../components/layouts/RegularList.jsx';
import { usePartsList } from '../hooks/usePartsList.js';
import { savePartsSet, loadPartsSet } from '../utils/storage.js';
import { downloadPartsPdf } from '../utils/pdf.js';
import { downloadCsv } from '../utils/csv.js';

export default function Parts() {
  const { setId } = useParams();
  const { parts, setFromServer, changeQuantity, totalValue, setParts } = usePartsList();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [csvFilename, setCsvFilename] = useState(`parts-${setId}`);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setLoading(true);
    setError(null);
    setMessage('');
    fetch(`/api/sets/${setId}/parts`)
      .then((res) => {
        if (!res.ok) throw new Error('Brak listy części dla tego zestawu.');
        return res.json();
      })
      .then((data) => setFromServer(data.parts))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [setId, setFromServer]);

  const handleSave = () => {
    savePartsSet(setId, parts.map(({ name, elementId, quantity, image, unitPrice }) => ({
      name,
      elementId,
      quantity,
      image,
      unitPrice,
    })));
    setMessage('Zapisano listę w WebStorage.');
  };

  const handleRestore = () => {
    const saved = loadPartsSet(setId);
    if (!saved) {
      setMessage('Brak zapisanego zestawu w WebStorage.');
      return;
    }
    setParts(saved);
    setMessage('Przywrócono zapis z WebStorage.');
  };

  const csvData = parts.map((p) => ({
    name: p.name,
    elementId: p.elementId,
    quantity: p.quantity,
    unitPrice: p.unitPrice,
    value: p.value,
  }));

  const csvHeaders = [
    { label: 'Nazwa', key: 'name' },
    { label: 'Numer', key: 'elementId' },
    { label: 'Ilość', key: 'quantity' },
    { label: 'Cena', key: 'unitPrice' },
    { label: 'Wartość', key: 'value' },
  ];

  if (loading) return <p className="status">Ładowanie części…</p>;
  if (error) {
    return (
      <section className="page">
        <h1>Lista części</h1>
        <p className="status error">{error}</p>
      </section>
    );
  }

  return (
    <section className="page parts-page">
      <h1>Lista części</h1>
      <p className="set-label">
        Zestaw: <strong>{setId}</strong>
      </p>

      <div className="parts-toolbar">
        <label>
          Nazwa pliku CSV:{' '}
          <input
            type="text"
            value={csvFilename}
            onChange={(e) => setCsvFilename(e.target.value)}
          />
        </label>
        <button
          type="button"
          className="btn"
          onClick={() =>
            downloadCsv(
              `${csvFilename.replace(/\.csv$/i, '')}.csv`,
              csvData,
              csvHeaders,
            )
          }
        >
          Pobierz CSV
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => downloadPartsPdf(setId, parts, totalValue)}
        >
          Generuj PDF
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleSave}>
          Zapisz SET
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleRestore}>
          Przywróć zapis
        </button>
      </div>

      {message && <p className="status info">{message}</p>}

      <RegularList
        parts={parts}
        onDecrease={(id) => changeQuantity(id, -1)}
        onIncrease={(id) => changeQuantity(id, 1)}
      />

      <p className="parts-total">
        Suma zestawu: <strong>{totalValue.toFixed(2)} PLN</strong>
      </p>
    </section>
  );
}
