import Hero from '@/components/Hero';
import QuickActions from '@/components/QuickActions';
import About from '@/components/About';
import SignatureDishes from '@/components/SignatureDishes';
import Ticker from '@/components/Ticker';
import RiceDelights from '@/components/RiceDelights';
import TandoorBreads from '@/components/TandoorBreads';
import OrderOnline from '@/components/OrderOnline';
import MenuSection from '@/components/MenuSection';
import PlattersBanner from '@/components/PlattersBanner';
import Events from '@/components/Events';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import Faq from '@/components/Faq';
import Visit from '@/components/Visit';

export default function Home() {
  return (
    <>
      {/* The hero stays put while the first sheet rises over it. */}
      <div className="hero-stack">
        <Hero />
        <div className="sheet theme-paper">
          <QuickActions />
          <About />
        </div>
      </div>
      <SignatureDishes />
      <Ticker
        variant="red"
        items={['Tandoori', 'Biryani', 'ਪੰਜਾਬ', 'Butter chicken', 'Dal makhni', 'Naan', 'ਤੰਦੂਰ', 'Malai chaap', 'Paneer tikka']}
      />
      <RiceDelights />
      <TandoorBreads />
      <OrderOnline />
      <MenuSection />
      <Ticker variant="sarson" items={['Butter chicken', 'Dal makhni', 'Biryani', 'Tandoori', 'Paneer tikka', 'Garlic naan', 'Rogan josh', 'Seekh kebab']} />
      <PlattersBanner />
      <Events />
      <Gallery />
      <Reviews />
      <Faq />
      <Visit />
    </>
  );
}
