import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MainLayout } from '../../components/layout/MainLayout';
import { PageCta } from '../../components/common/PageCta';
import {
  ALL_PUBLICATIONS,
  BLOG_ARTICLES,
  getBlogArticleBySlug,
} from '../../data/blogArticles';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Link2,
  List,
  Mail,
} from 'lucide-react';

export const BlogPostDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = getBlogArticleBySlug(slug);
  const [copied, setCopied] = useState(false);
  const [subscribeEmail, setSubscribeEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCopied(false);
    if (article && article.sections.length > 0) {
      setActiveSectionId(article.sections[0].id);
    }
  }, [slug, article]);

  useEffect(() => {
    if (!article) return;
    const ids = [...article.sections.map((s) => s.id), 'key-takeaways'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 150;
      let current = ids[0] || '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSectionId(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article]);

  const handleCopyLink = () => {
    if (navigator.clipboard && window.location.href) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribeEmail.trim()) {
      setSubscribed(true);
      setSubscribeEmail('');
    }
  };

  if (!article) {
    return (
      <MainLayout>
        <section className="bg-[#F6EFE2] border-b border-[#EADBC6] py-20 md:py-28 font-body text-[#220901]">
          <div className="max-w-[780px] mx-auto px-4 sm:px-6 text-center space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6EFE2] border border-[#F4D89C] px-3.5 py-1 text-xs font-mono font-bold text-[#BC3908] uppercase">
              ARTICLE NOT FOUND
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#220901]">
              We couldn’t find that blog article
            </h1>
            <p className="text-sm sm:text-base text-[#563E37]">
              The article you requested may have moved or been updated. Explore all engineering, compliance, and product posts below.
            </p>
            <div className="pt-2">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 rounded-full bg-[#BC3908] hover:bg-[#941B0C] px-6 py-3 text-xs font-semibold text-white transition-colors"
              >
                <ArrowLeft size={14} />
                <span>Back to all blog posts</span>
              </Link>
            </div>
          </div>
        </section>
        <PageCta />
      </MainLayout>
    );
  }

  const currentIdx = BLOG_ARTICLES.findIndex((a) => a.slug === article.slug);
  const prevArticle = currentIdx > 0 ? BLOG_ARTICLES[currentIdx - 1] : null;
  const nextArticle =
    currentIdx >= 0 && currentIdx < BLOG_ARTICLES.length - 1
      ? BLOG_ARTICLES[currentIdx + 1]
      : null;

  const relatedArticles = ALL_PUBLICATIONS.filter((a) => a.slug !== article.slug).slice(0, 3);

  const stripLeadingNumber = (heading: string) => heading.replace(/^\d+\.\s*/, '');

  return (
    <MainLayout>
      <article className="font-body text-[#220901]">
        {/* 1. Structured Hero Section (phero + phero-grid) */}
        <section
          className="relative w-full border-b border-[#EADBC6] pt-10 pb-14 sm:pt-14 sm:pb-16 overflow-hidden"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 55% at 15% 15%, rgba(246, 170, 28, 0.14), transparent 70%), radial-gradient(ellipse 55% 50% at 85% 80%, rgba(188, 57, 8, 0.09), transparent 70%), linear-gradient(135deg, #FDFBF7 0%, #F6EFE2 100%)',
            backgroundColor: '#F6EFE2',
          }}
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 relative z-10">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#826B63]">
                <li>
                  <Link to="/" className="hover:text-[#BC3908] transition-colors">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight size={12} aria-hidden="true" />
                  <Link to="/blog" className="hover:text-[#BC3908] transition-colors">
                    Blog
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight size={12} aria-hidden="true" />
                  <span className="text-[#220901] font-semibold truncate max-w-[260px] sm:max-w-md" aria-current="page">
                    {article.title}
                  </span>
                </li>
              </ol>
            </nav>

            {/* Two-Column Hero Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="font-mono font-bold uppercase tracking-[0.14em] text-[#BC3908] text-[11px]">
                    {article.category}
                  </span>
                  <span className="text-[#826B63]">·</span>
                  <span className="text-[#563E37] font-medium">{article.date}</span>
                  <span className="text-[#826B63]">·</span>
                  <span className="text-[#563E37] inline-flex items-center gap-1 font-mono text-[11px]">
                    <Clock size={12} className="text-[#BC3908]" />
                    {article.readTime}
                  </span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#220901] leading-[1.15] tracking-tight">
                  {article.title}
                </h1>

                <p className="text-base sm:text-[17px] text-[#563E37] leading-[1.6] max-w-xl">
                  {article.excerpt}
                </p>

                {/* Primary Hero CTAs + Share Link */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    to="/start"
                    className="inline-flex items-center justify-center rounded-full bg-[#BC3908] hover:bg-[#941B0C] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors"
                  >
                    Start free sandbox
                  </Link>
                  <Link
                    to="/demo"
                    className="inline-flex items-center justify-center rounded-full bg-white hover:bg-[#FDFBF7] border border-[#EADBC6] px-6 py-3 text-xs sm:text-sm font-semibold text-[#220901] transition-colors"
                  >
                    Request a demo
                  </Link>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/80 hover:bg-white border border-[#EADBC6] px-4 py-3 text-xs font-semibold text-[#220901] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check size={13} className="text-emerald-700" />
                        <span className="text-emerald-700">Link copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 size={13} className="text-[#BC3908]" />
                        <span>Share</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right Hero Shot Frame */}
              <div className="lg:col-span-6">
                <div className="rounded-3xl overflow-hidden border border-[#EADBC6] bg-white shadow-xl aspect-[16/10]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/blog/blog-featured.jpg';
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Two-Column Guide Body: Left Main Content + Right Sticky Sidebar */}
        <section className="bg-white py-14 sm:py-16 border-b border-[#EADBC6]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12">
            <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_340px] gap-10 lg:gap-14 items-start">
              {/* Main Content Column (order-2 on mobile so TOC appears first, left column on desktop) */}
              <div className="order-2 lg:order-1 min-w-0 w-full space-y-8">
                {/* Editorial Lead Intro + Author Attribution */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-4 border-b border-[#EADBC6]">
                    <img
                      src={article.author.avatar}
                      alt={article.author.name}
                      className="w-10 h-10 rounded-full object-cover border border-[#EADBC6]"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/blog/author-aryan.jpg';
                      }}
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#220901]">{article.author.name}</div>
                      <div className="text-xs text-[#563E37]">{article.author.role}</div>
                    </div>
                    <Link
                      to="/blog"
                      className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#BC3908] hover:text-[#621708] transition-colors shrink-0"
                    >
                      <ArrowLeft size={13} />
                      <span>All Posts</span>
                    </Link>
                  </div>

                  <p className="text-[17px] sm:text-[18px] text-[#220901] leading-[1.7] font-medium">
                    {article.excerpt}
                  </p>
                  <p className="text-sm sm:text-base text-[#563E37] leading-[1.7]">
                    {article.author.bio}
                  </p>
                </div>

                {/* Step / Guide Cards Stack */}
                <div className="space-y-6">
                  {article.sections.map((section, idx) => (
                    <div
                      key={section.id}
                      id={section.id}
                      className="scroll-mt-28 rounded-2xl bg-white border border-[#EADBC6] hover:border-[#BC3908]/40 p-6 sm:p-8 shadow-2xs hover:shadow-md transition-all space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3.5">
                        <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-[#F6EFE2] border border-[#F4D89C] font-mono text-[11px] font-bold uppercase tracking-wider text-[#BC3908] shrink-0">
                          PART 0{idx + 1}
                        </span>
                        <h2 className="font-display font-bold text-xl sm:text-[22px] text-[#220901] leading-snug">
                          {stripLeadingNumber(section.heading)}
                        </h2>
                      </div>

                      <div className="space-y-3.5 text-sm sm:text-[15.5px] text-[#563E37] leading-[1.65]">
                        {section.paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>

                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="space-y-2.5 pt-2">
                          {section.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-xs sm:text-[14.5px] text-[#220901] leading-[1.55]"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#BC3908] mt-2 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.codeSnippet && (
                        <div className="mt-3 rounded-xl bg-[#220901] text-white border border-[#4A1106] overflow-hidden shadow-sm">
                          <div className="px-4 py-2.5 border-b border-white/10 text-[11px] font-mono text-[#F6AA1C] flex items-center justify-between">
                            <span>{section.codeSnippet.title}</span>
                            <span className="text-emerald-400">verified spec</span>
                          </div>
                          <pre className="p-4 sm:p-5 text-xs font-mono text-white/90 overflow-x-auto leading-relaxed">
                            <code>{section.codeSnippet.code}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Highlight / Key Takeaways Callout Box */}
                <div
                  id="key-takeaways"
                  className="scroll-mt-28 rounded-2xl bg-[#F6EFE2] border border-[#EADBC6] p-6 sm:p-8 space-y-4"
                >
                  <h2 className="font-display font-bold text-xl sm:text-[22px] text-[#220901]">
                    Key Takeaways
                  </h2>
                  <ul className="space-y-2.5">
                    {article.takeaways.map((takeaway) => (
                      <li
                        key={takeaway}
                        className="flex items-start gap-2.5 text-xs sm:text-[15px] font-medium text-[#220901] leading-relaxed"
                      >
                        <CheckCircle2 size={16} className="text-[#BC3908] shrink-0 mt-1" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Topic Tags */}
                  <div className="pt-3 border-t border-[#EADBC6] flex flex-wrap items-center gap-2">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white border border-[#EADBC6] px-3 py-1 text-[11px] font-mono font-medium text-[#563E37]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Prev / Next Navigation */}
                {(prevArticle || nextArticle) && (
                  <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {prevArticle ? (
                      <Link
                        to={`/blog/${prevArticle.slug}`}
                        className="group p-4 rounded-2xl border border-[#EADBC6] hover:border-[#BC3908] bg-[#FDFBF7] transition-all"
                      >
                        <div className="text-[11px] font-mono text-[#826B63] inline-flex items-center gap-1 mb-1">
                          <ArrowLeft size={12} />
                          <span>Previous Article</span>
                        </div>
                        <div className="font-display font-bold text-sm sm:text-base text-[#220901] group-hover:text-[#BC3908] transition-colors leading-snug">
                          {prevArticle.title}
                        </div>
                      </Link>
                    ) : (
                      <div />
                    )}

                    {nextArticle && (
                      <Link
                        to={`/blog/${nextArticle.slug}`}
                        className="group p-4 rounded-2xl border border-[#EADBC6] hover:border-[#BC3908] bg-[#FDFBF7] transition-all sm:text-right"
                      >
                        <div className="text-[11px] font-mono text-[#826B63] inline-flex items-center gap-1 mb-1">
                          <span>Next Article</span>
                          <ArrowRight size={12} />
                        </div>
                        <div className="font-display font-bold text-sm sm:text-base text-[#220901] group-hover:text-[#BC3908] transition-colors leading-snug">
                          {nextArticle.title}
                        </div>
                      </Link>
                    )}
                  </div>
                )}
              </div>

              {/* Right Sticky Sidebar: TOC Card + Dark Promo Card */}
              <aside className="order-1 lg:order-2 w-full lg:sticky lg:top-24 flex flex-col gap-6">
                {/* Card 1: Table of Contents */}
                <div className="rounded-2xl bg-white border border-[#EADBC6] p-5 sm:p-6 shadow-2xs">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#220901] mb-3.5 flex items-center gap-2">
                    <List size={15} className="text-[#BC3908]" />
                    <span>In this guide</span>
                  </div>
                  <nav aria-label="Table of contents" className="flex flex-col gap-2">
                    {article.sections.map((section, idx) => {
                      const isActive = activeSectionId === section.id;
                      return (
                        <a
                          key={section.id}
                          href={`#${section.id}`}
                          onClick={() => setActiveSectionId(section.id)}
                          className={`block px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold border transition-all truncate ${
                            isActive
                              ? 'bg-[#F6EFE2] text-[#BC3908] border-[#F4D89C] font-bold shadow-2xs'
                              : 'bg-white text-[#563E37] border-[#EADBC6] hover:bg-[#FDFBF7] hover:text-[#220901]'
                          }`}
                        >
                          {idx + 1}. {stripLeadingNumber(section.heading)}
                        </a>
                      );
                    })}
                    <a
                      href="#key-takeaways"
                      onClick={() => setActiveSectionId('key-takeaways')}
                      className={`block px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold border transition-all truncate ${
                        activeSectionId === 'key-takeaways'
                          ? 'bg-[#F6EFE2] text-[#BC3908] border-[#F4D89C] font-bold shadow-2xs'
                          : 'bg-white text-[#563E37] border-[#EADBC6] hover:bg-[#FDFBF7] hover:text-[#220901]'
                      }`}
                    >
                      {article.sections.length + 1}. Key Takeaways
                    </a>
                  </nav>
                </div>

                {/* Card 2: Dark Punya Perks Promo & Newsletter Card */}
                <div
                  className="rounded-2xl p-6 text-white shadow-xl border border-[#BC3908]/30 space-y-4"
                  style={{
                    background: 'linear-gradient(155deg, #220901 0%, #4A1106 60%, #140500 100%)',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#BC3908] flex items-center justify-center font-display font-bold text-white text-xs shadow-xs">
                      P
                    </div>
                    <span className="font-display font-semibold text-sm text-white tracking-tight">
                      Punya <span className="text-[#F6AA1C]">Perks</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-lg text-white leading-snug">
                      Get new loyalty architecture posts once a month
                    </h3>
                    <p className="text-xs text-white/75 leading-relaxed mt-2">
                      Double-entry point ledgers, regional DPDP &amp; ANZ compliance checklists, and POS cutover playbooks.
                    </p>
                  </div>

                  {subscribed ? (
                    <div className="rounded-xl bg-white/10 border border-white/15 p-3 text-xs text-[#F6AA1C] flex items-center gap-2">
                      <CheckCircle2 size={15} className="shrink-0" />
                      <span>Subscribed to monthly product &amp; ledger notes.</span>
                    </div>
                  ) : (
                    <form onSubmit={handleSubscribe} className="space-y-2.5">
                      <div className="relative">
                        <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50" />
                        <input
                          type="email"
                          required
                          value={subscribeEmail}
                          onChange={(e) => setSubscribeEmail(e.target.value)}
                          placeholder="Work email address"
                          className="w-full h-10 pl-9 pr-3 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 outline-none focus:border-[#F6AA1C]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full h-10 rounded-xl bg-[#F6AA1C] hover:bg-[#BC3908] text-xs font-semibold text-[#220901] hover:text-white transition-colors cursor-pointer"
                      >
                        Subscribe
                      </button>
                    </form>
                  )}

                  <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
                    <Link
                      to="/start"
                      className="w-full py-2.5 px-4 rounded-full bg-white text-[#220901] hover:bg-[#F6EFE2] text-xs font-semibold text-center transition-colors"
                    >
                      Start free sandbox
                    </Link>
                    <Link
                      to="/demo"
                      className="w-full py-2.5 px-4 rounded-full border border-white/20 text-white hover:bg-white/10 text-xs font-semibold text-center transition-colors"
                    >
                      Request a demo
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </article>

      {/* 3. Read Next / Continue Reading 3-Column Strip */}
      <section className="bg-[#F6EFE2]/60 py-12 sm:py-16 border-b border-[#EADBC6] font-body">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#BC3908]">
                MORE FROM THE BLOG
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#220901] mt-1">
                Read next
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#BC3908] hover:text-[#621708] transition-colors"
            >
              <span>View all blog posts</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group rounded-2xl bg-white border border-[#EADBC6] hover:border-[#BC3908] p-5 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all"
              >
                <div>
                  <div className="h-40 rounded-xl overflow-hidden bg-[#F6EFE2] mb-4">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-[11px] mb-2">
                    <span className="font-bold text-[#BC3908]">{post.category}</span>
                    <span className="text-[#826B63]">·</span>
                    <span className="text-[#826B63]">{post.readTime}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#220901] group-hover:text-[#BC3908] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[#563E37] mt-2 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#EFE3D0] flex items-center justify-between text-xs font-semibold text-[#BC3908]">
                  <span className="text-[#563E37] font-normal">{post.author.name}</span>
                  <span className="inline-flex items-center gap-1">
                    Read <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bottom CTA Band */}
      <PageCta />
    </MainLayout>
  );
};

export default BlogPostDetailPage;
