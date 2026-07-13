import { useState } from 'react';
import '../componant/nav/nav.css';
import '../componant/slider/slider.css';
import '../componant/hero/hero.css';
import '../componant/howto/howto.css';
import '../componant/contributors/contributors.css';
import Nav from '../componant/nav/nav.jsx';
import Hero from '../componant/hero/hero.jsx';
import Slider from '../componant/slider/slider.jsx';
import Howto from '../componant/howto/howto.jsx';
import Contributers from '../componant/contributors/contributors.jsx';
import Designwin from '../componant/designwin/desingwin.jsx';

function App() {
  const [view, setView] = useState('landing');

  return (
    <>
      {view === 'landing' && (
        <>
          <Nav />
          <Hero onCreateResume={() => setView('editor')} />
          <Slider />
          <Howto />
          <Contributers />
        </>
      )}

      {view === 'editor' && (
        <Designwin onBack={() => setView('landing')} />
      )}
    </>
  );
}




export default App;