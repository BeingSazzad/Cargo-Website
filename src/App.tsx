import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GlobalCoverageSection } from './components/GlobalCoverageSection';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LogoCarousel } from './components/LogoCarousel';
import { BlogModal, QuoteModal, VideoModal } from './components/Modals';
import { PreFooterCta } from './components/PreFooterCta';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialSection } from './components/TestimonialSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { type BlogPost } from './data/cargoData';

export function App() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <main className="flex-1">
        <HeroSection
          onPlayVideo={() => setVideoOpen(true)}
          onOpenQuote={() => setQuoteOpen(true)}
        />
        <AboutSection />
        <LogoCarousel />
        <ServicesSection onPlayVideo={() => setVideoOpen(true)} />
        <WhyChooseUsSection />
        <GlobalCoverageSection />
        <HowItWorksSection onOpenQuote={() => setQuoteOpen(true)} />
        <TestimonialSection />
        <FaqSection />
        <BlogSection onSelectPost={(post) => setSelectedPost(post)} />
        <PreFooterCta />
      </main>

      <Footer onOpenQuote={() => setQuoteOpen(true)} />

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
      <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />
    </div>
  );
}

export default App;
