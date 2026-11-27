import { HeroSection } from '@/components/HeroSection';
import { SelectedWorkSection } from '@/components/SelectedWorkSection';
import { ScrollTickerBand } from '@/components/ScrollTickerBand';
import { BehindScreenSection } from '@/components/BehindScreenSection';
import { EngineeringProcessSection } from '@/components/EngineeringProcessSection';
import { ToolboxSection } from '@/components/ToolboxSection';
import { ContactSection } from '@/components/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SelectedWorkSection />
      <ScrollTickerBand />
      <BehindScreenSection />
      <EngineeringProcessSection />
      <ToolboxSection />
      <ContactSection />
    </>
  );
}
