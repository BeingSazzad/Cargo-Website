import { useState, type FormEvent } from 'react';
import heroCardThumb from '../../assets/hero-card-thumb.jpg';
import type { BlogPost } from '../../types/cargo';
import { ActionButton } from '../ui/ActionButton';

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
}

export function VideoModal({ open, onClose }: VideoModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Nexport operations preview"
      onClick={onClose}
    >
      <div
        className="bg-[#141414] text-white rounded-[20px] max-w-[780px] w-full overflow-hidden shadow-2xl border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <span className="font-display text-[24px] tracking-[1px]">
            NEXPORT: HOW WE SHIP YOUR CARGO
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="size-9 rounded-full bg-white/10 hover:bg-[#F25C05] flex items-center justify-center cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="relative aspect-video bg-black">
          <img
            src={heroCardThumb}
            alt="Port container terminal operations"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6">
            <span className="text-xs uppercase tracking-widest text-[#F25C05] font-semibold mb-1">
              01 / Port to Your Door
            </span>
            <p className="text-lg font-medium text-white max-w-xl">
              Ships, warehouses, and delivery trucks managed by one helpful
              team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
}

export function QuoteModal({ open, onClose }: QuoteModalProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Request a shipping quote"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-[20px] max-w-[520px] w-full p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-[32px] leading-none text-[#141414]">
            Request a Shipping Quote
          </h3>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="size-9 rounded-full bg-[#F5F5F5] hover:bg-[#EBEBEB] flex items-center justify-center cursor-pointer transition-colors text-[#141414]"
          >
            ✕
          </button>
        </div>

        {submitted ? (
          <div className="bg-[#F5F5F5] rounded-[16px] p-6 text-center flex flex-col gap-3">
            <p className="font-display text-[24px] text-[#F25C05]">
              Request Received
            </p>
            <p className="text-[15px] text-[#454545]">
              We got your message. Our team will reply soon with route options
              and shipping prices.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2 self-center bg-[#F25C05] text-white rounded-full px-6 py-2.5 text-sm cursor-pointer hover:bg-[#D94E00] transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-[#141414] mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Alex Tan"
                className="w-full rounded-[12px] border border-black/15 px-4 py-2.5 text-sm focus:outline-none focus:border-[#F25C05]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#141414] mb-1">
                Work Email
              </label>
              <input
                type="email"
                required
                placeholder="name@company.com"
                className="w-full rounded-[12px] border border-black/15 px-4 py-2.5 text-sm focus:outline-none focus:border-[#F25C05]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#141414] mb-1">
                Shipment Details
              </label>
              <textarea
                rows={3}
                required
                placeholder="Pickup city, destination city, cargo weight or container size..."
                className="w-full rounded-[12px] border border-black/15 px-4 py-2.5 text-sm focus:outline-none focus:border-[#F25C05]"
              />
            </div>
            <div className="mt-2">
              <ActionButton label="Send Inquiry" type="submit" />
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

interface BlogModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export function BlogModal({ post, onClose }: BlogModalProps) {
  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[20px] max-w-[640px] w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[260px]">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="absolute top-4 right-4 size-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center cursor-pointer text-[#141414] shadow"
          >
            ✕
          </button>
        </div>
        <div className="p-6 sm:p-8 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-[#F25C05]">{post.date}</span>
            <span className="text-xs font-medium text-[#6F6F6F] bg-[#F5F5F5] px-2.5 py-1 rounded-full">
              {post.category}
            </span>
          </div>
          <h3 className="font-display text-[32px] leading-tight text-[#141414]">
            {post.title}
          </h3>
          <p className="text-[16px] leading-[26px] text-[#454545]">
            {post.fullText}
          </p>
        </div>
      </div>
    </div>
  );
}
