import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Capabilities from './components/Capabilities';
import ScrollThread from './components/ScrollThread';

export default function App() {
  return (
    <main>
      <Navbar />
      <ScrollThread />
      <Hero />
      <Capabilities />
    </main>
  );
}