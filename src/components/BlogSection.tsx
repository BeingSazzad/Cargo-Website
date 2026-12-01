import calendarSvg from '../assets/calendar.svg';
import { BLOG_POSTS, type BlogPost } from '../data/cargoData';
import { ActionButton } from './ActionButton';
import { SectionBadge } from './SectionBadge';

interface BlogSectionProps {
  onSelectPost: (post: BlogPost) => void;
}

export function BlogSection({ onSelectPost }: BlogSectionProps) {
  return (
    <section
      id="blog"
      className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-[72px] lg:py-[96px]"
    >
      <div className="flex flex-col gap-[40px]">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-[20px]">
          <SectionBadge label="BLOG" centered />
          <h2 className="font-display text-[44px] leading-[48px] sm:text-[54px] sm:leading-[58px] lg:text-[64px] lg:leading-[70px] tracking-[-0.02em] text-[#141414] max-w-[740px]">
            Simple Guides For
            <br />
            Shippers
          </h2>
        </div>

        {/* Compact 3-Card Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[26px]">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-[#F5F5F5] rounded-[20px] p-[16px] border border-black/5 hover:border-[#F25C05]/35 hover:shadow-md transition-all flex flex-col gap-[16px]"
            >
              <button
                type="button"
                onClick={() => onSelectPost(post)}
                className="block w-full h-[210px] sm:h-[225px] rounded-[14px] overflow-hidden cursor-pointer text-left group shrink-0"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover object-[50%_60%] group-hover:scale-105 transition-transform duration-500"
                />
              </button>

              <div className="px-[4px] pb-[4px] flex flex-col gap-[12px] flex-1">
                <div className="inline-flex items-center gap-[6px]">
                  <img
                    src={calendarSvg}
                    alt=""
                    width={15}
                    height={15}
                    className="size-[15px]"
                  />
                  <span className="text-[14px] leading-[14px] text-[#F25C05] font-medium">
                    {post.date}
                  </span>
                </div>

                <h3 className="font-display text-[24px] leading-[30px] tracking-[-0.02em] text-[#141414]">
                  {post.title}
                </h3>

                <p className="text-[15px] leading-[22px] text-[#454545] flex-1">
                  {post.excerpt}
                </p>

                <div className="pt-[4px]">
                  <ActionButton
                    label="Read more"
                    onClick={() => onSelectPost(post)}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
