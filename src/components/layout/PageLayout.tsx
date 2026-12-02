import { type ReactNode } from 'react';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import {
  setQuoteOpen,
  setSelectedPost,
  setVideoOpen,
} from '../../redux/slices/cargoSlice';
import { BlogModal, QuoteModal, VideoModal } from '../shared/Modals';
import { PreFooterCta } from '../web-pages/home/PreFooterCta';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

interface PageLayoutProps {
  children: ReactNode;
  showPreFooter?: boolean;
}

export function PageLayout({ children, showPreFooter = true }: PageLayoutProps) {
  const dispatch = useAppDispatch();
  const { videoOpen, quoteOpen, selectedPost } = useAppSelector(
    (state) => state.cargo,
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <Navbar />
      <main className="flex-1">{children}</main>
      {showPreFooter && <PreFooterCta />}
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
