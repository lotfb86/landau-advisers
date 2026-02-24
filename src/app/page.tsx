import Hero from '@/components/home/Hero';
import ServicesPreview from '@/components/home/ServicesPreview';
import ProcessSection from '@/components/home/ProcessSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import IndustriesSection from '@/components/home/IndustriesSection';
import ToolsPreview from '@/components/home/ToolsPreview';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <ProcessSection />
      <TestimonialsSection />
      <IndustriesSection />
      <ToolsPreview />
    </>
  );
}
