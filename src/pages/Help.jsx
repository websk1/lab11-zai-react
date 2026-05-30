import { useState } from 'react';
import SplitScreen from '../components/layouts/SplitScreen.jsx';
import Faq from './Faq.jsx';
import Form from './Form.jsx';

export default function Help() {
  const [direction, setDirection] = useState('horizontal');
  const [selectedFaqId, setSelectedFaqId] = useState(1);

  const toggleLayout = () => {
    setDirection((d) => (d === 'horizontal' ? 'vertical' : 'horizontal'));
  };

  return (
    <section className="page help-page">
      <div className="help-header">
        <h1>Pomoc</h1>
        <button type="button" className="btn btn-secondary" onClick={toggleLayout}>
          Zmień układ ({direction === 'horizontal' ? 'pionowy' : 'poziomy'})
        </button>
      </div>

      <SplitScreen
        direction={direction}
        leftWidth="42%"
        rightWidth="58%"
        left={<Faq selectedId={selectedFaqId} onSelect={setSelectedFaqId} />}
        right={<Form />}
      />
    </section>
  );
}
