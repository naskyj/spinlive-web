import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import ProductSection from '@/components/ProductSection';
import CTASection from '@/components/CTASection';
import TestimonialSection from '@/components/TestimonialSection';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <ProductSection />
      <TestimonialSection />
      <CTASection />
    </main>
  );
}
