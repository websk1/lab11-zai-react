export default function Intro() {
  return (
    <section className="page intro-page">
      <h1>Brick Lister</h1>
      <p>
        Aplikacja do listowania części klocków LEGO wraz ze zdjęciami dla budowanych
        zestawów, wyliczania kosztów oraz generowania list części.
      </p>
      <p>
        Projekt inspirowany systemami <strong>Pick a Brick</strong> (lego.com) oraz{' '}
        <strong>BrickLink</strong> — łączy wymagania typowe dla nowoczesnych aplikacji
        webowych: import CSV, podgląd zestawów, eksport danych i pomoc użytkownikowi.
      </p>
      <ul>
        <li>Przeglądaj zestawy na stronie Zestawy</li>
        <li>Otwórz listę części dla wybranego numeru zestawu</li>
        <li>Eksportuj CSV lub PDF, zapisuj postęp w przeglądarce</li>
        <li>Skorzystaj z FAQ i formularza kontaktowego w Pomocy</li>
      </ul>
    </section>
  );
}
