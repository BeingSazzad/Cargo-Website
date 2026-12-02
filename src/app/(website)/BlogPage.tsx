import calendarSvg from '../../assets/calendar.svg';
import { PageLayout } from '../../components/layout/PageLayout';
import { PageHero } from '../../components/shared/PageHero';
import { ActionButton } from '../../components/ui/ActionButton';
import { BLOG_POSTS } from '../../Mockdata';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import {
  setBlogCategoryFilter,
  setSelectedPost,
} from '../../redux/slices/cargoSlice';
import type { BlogCategory } from '../../types/cargo';

const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Warehouse',
  'Ocean Freight',
  'Air Cargo',
];

export function BlogPage() {
  const dispatch = useAppDispatch();
  const activeCategory = useAppSelector(
    (state) => state.cargo.blogCategoryFilter,
  );

  const visiblePosts =
    activeCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  const [leadPost, ...restPosts] = visiblePosts;

  return (
    <PageLayout>
      <PageHero
        badge="BLOG"
        title={
          <>
            Simple Guides For
            <br />
            Shippers
          </>
        }
        description="Practical shipping notes on container sizes, customs paperwork, warehouse staging, and air freight routes."
      />

      <section className="w-full max-w-[1300px] mx-auto px-5 sm:px-8 xl:px-0 py-[64px] lg:py-[88px]">
        {/* Category Underline Tabs */}
        <div className="flex flex-wrap gap-6 sm:gap-8 border-b border-[#141414]/10 mb-[40px]">
          {BLOG_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => dispatch(setBlogCategoryFilter(category))}
                className={`pb-3.5 text-[15px] font-medium border-b-2 -mb-px transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#F25C05] text-[#141414] font-semibold'
                    : 'border-transparent text-[#6F6F6F] hover:text-[#141414]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Featured Lead Article */}
        {leadPost && (
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-[48px] mb-[48px] border-b border-[#141414]/10">
            <button
              type="button"
              onClick={() => dispatch(setSelectedPost(leadPost))}
              className="lg:col-span-7 h-[260px] sm:h-[340px] lg:h-[380px] rounded-[20px] overflow-hidden cursor-pointer group"
            >
              <img
                src={leadPost.image}
                alt={leadPost.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </button>

            <div className="lg:col-span-5 flex flex-col items-start gap-4">
              <div className="inline-flex items-center gap-[6px]">
                <img
                  src={calendarSvg}
                  alt=""
                  width={15}
                  height={15}
                  className="size-[15px]"
                />
                <span className="text-[14px] leading-[14px] text-[#F25C05] font-medium">
                  {leadPost.date}
                </span>
              </div>

              <h2 className="font-display text-[32px] leading-[38px] tracking-[-0.02em] text-[#141414]">
                {leadPost.title}
              </h2>

              <p className="text-[16px] leading-[24px] text-[#454545]">
                {leadPost.fullText}
              </p>

              <div className="pt-2">
                <ActionButton
                  label="Read Article"
                  onClick={() => dispatch(setSelectedPost(leadPost))}
                />
              </div>
            </div>
          </article>
        )}

        {/* Remaining Articles */}
        {restPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[28px]">
            {restPosts.map((post) => (
              <article
                key={post.id}
                className="bg-[#F5F5F5] rounded-[20px] p-[16px] border border-black/5 hover:border-[#F25C05]/35 hover:shadow-md transition-all flex flex-col gap-[16px]"
              >
                <button
                  type="button"
                  onClick={() => dispatch(setSelectedPost(post))}
                  className="block w-full h-[210px] sm:h-[225px] rounded-[14px] overflow-hidden cursor-pointer text-left group shrink-0"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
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
                      onClick={() => dispatch(setSelectedPost(post))}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </PageLayout>
  );
}
