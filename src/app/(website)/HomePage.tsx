import { Footer } from '../../components/layout/Footer';
import { LogoCarousel } from '../../components/shared/LogoCarousel';
import { BlogModal, QuoteModal, VideoModal } from '../../components/shared/Modals';
import {
  AboutSection,
  BlogSection,
  FaqSection,
  GlobalCoverageSection,
  HeroSection,
  HowItWorksSection,
  PreFooterCta,
  ServicesSection,
  TestimonialSection,
  WhyChooseUsSection,
} from '../../components/web-pages/home';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import {
  setQuoteOpen,
  setSelectedPost,
  setVideoOpen,
} from '../../redux/slices/cargoSlice';

export function HomePage() {
  const dispatch = useAppDispatch();
  const { videoOpen, quoteOpen, selectedPost } = useAppSelector(
    (state) => state.cargo,
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <main className="flex-1">
        <HeroSection
          onPlayVideo={() => dispatch(setVideoOpen(true))}
          onOpenQuote={() => dispatch(setQuoteOpen(true))}
        />
        <AboutSection />
        <LogoCarousel />
        <ServicesSection onPlayVideo={() => dispatch(setVideoOpen(true))} />
        <WhyChooseUsSection />
        <GlobalCoverageSection />
        <HowItWorksSection onOpenQuote={() => dispatch(setQuoteOpen(true))} />
        <TestimonialSection />
        <FaqSection />
        <BlogSection onSelectPost={(post) => dispatch(setSelectedPost(post))} />
        <PreFooterCta />
      </main>

      <Footer onOpenQuote={() => dispatch(setQuoteOpen(true))} />

      <VideoModal
        open={videoOpen}
        onClose={() => dispatch(setVideoOpen(false))}
      />
      <QuoteModal
        open={quoteOpen}
        onClose={() => dispatch(setQuoteOpen(false))}
      />
      <BlogModal
        post={selectedPost}
        onClose={() => dispatch(setSelectedPost(null))}
      />
    </div>
  );
}
