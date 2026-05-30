import { useState } from 'react';

export default function Form() {
  const [author, setAuthor] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!author.trim() || !title.trim() || !body.trim()) {
      setStatus({ type: 'error', text: 'Wypełnij wszystkie pola.' });
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author, title, body }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Błąd wysyłki.');
      setStatus({ type: 'ok', text: 'Wiadomość zapisana w bazie SQLite.' });
      setAuthor('');
      setTitle('');
      setBody('');
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  return (
    <div className="contact-form-block">
      <h2>Wyślij e-mail do autora</h2>
      <address className="contact-info">
        <strong>Brick Lister — ZAI Lab 11</strong>
        <br />
        Akademia im. Jakuba z Paradyża w Gorzowie Wlkp.
        <br />
        Wydział Techniczny
        <br />
        Kontakt: lab11@example.edu.pl
      </address>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Autor:
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </label>
        <label>
          Tytuł:
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label>
          Treść:
          <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={5} />
        </label>
        <button type="submit" className="btn">
          Wyślij
        </button>
      </form>

      {status && (
        <p className={`status ${status.type === 'ok' ? 'info' : 'error'}`}>{status.text}</p>
      )}
    </div>
  );
}
