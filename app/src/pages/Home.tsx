import { Header } from '@/components/Header';
import { CartDrawer } from '@/components/CartDrawer';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { ScrollToTop } from '@/components/ScrollToTop';
import { HeroSection } from '@/sections/HeroSection';
import { TrustBadges } from '@/sections/TrustBadges';
import { FeaturedCategories } from '@/sections/FeaturedCategories';
import { FeaturedProducts } from '@/sections/FeaturedProducts';
import { PromoBanner } from '@/sections/PromoBanner';
import { Bestsellers } from '@/sections/Bestsellers';
import { NewArrivals } from '@/sections/NewArrivals';
import { InstagramFeed } from '@/sections/InstagramFeed';
import { Newsletter } from '@/sections/Newsletter';

export function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <CartDrawer />
      
      <main>
        <HeroSection />
        <TrustBadges />
        <FeaturedCategories />
        <FeaturedProducts />
        <PromoBanner />
        <Bestsellers />
        <NewArrivals />
        <InstagramFeed />
        <Newsletter />
      </main>
      
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
}
