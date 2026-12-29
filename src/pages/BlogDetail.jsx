import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  FolderOpen,
  Share2,
  User,
} from "lucide-react";
import { blogsData } from "../data/blogsData";
import { coursesData } from "../data/coursesData";

export default function BlogDetail({ slug }) {
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);

  const post = useMemo(
    () => blogsData.find((item) => item.slug === slug || item.id === slug) || null,
    [slug]
  );

  const relatedCourse = useMemo(
    () =>
      post?.relatedCourseSlug
        ? coursesData.find((c) => c.slug === post.relatedCourseSlug)
        : null,
    [post]
  );

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    const sameCat = blogsData.filter(
      (b) => b.slug !== post.slug && b.category === post.category
    );
    const filler = blogsData.filter(
      (b) => b.slug !== post.slug && b.category !== post.category
    );
    return [...sameCat, ...filler].slice(0, 3);
  }, [post]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  if (!post) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center text-slate-900">
        <h1 className="text-3xl font-extrabold">Article Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          That blog post isn&apos;t available—head back to browse all guides.
        </p>
        <a
          href="/blog"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1f3fae] px-6 py-3 text-sm font-semibold text-white hover:bg-[#182f85]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </a>
      </main>
    );
  }

  return (
    <main className="relative w-full pb-20 text-slate-900">
      {/* Reading Progress Bar */}
      <div className="sticky top-0 z-40 h-1 w-full bg-indigo-100/70">
        <div
          className="h-full bg-[#1f3fae] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <article className="mx-auto w-[92%] max-w-4xl pt-10 lg:pt-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <a
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1f3fae] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            All Articles
          </a>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white/90 px-4 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#1f3fae] hover:text-[#1f3fae]"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5" />}
            {copied ? "Link Copied" : "Share Article"}
          </button>
        </div>

        {/* Header Card */}
        <header className="mt-5 overflow-hidden rounded-3xl border border-indigo-100 bg-white/95 shadow-sm">
          <div className="aspect-[16/8] w-full overflow-hidden bg-slate-100">
            <img
              src={post.image}
              alt={post.title}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1 font-semibold text-[#1f3fae]">
                <User className="h-3.5 w-3.5" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1">
                <FolderOpen className="h-3.5 w-3.5" />
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {post.excerpt}
            </p>
          </div>
        </header>

        {/* Article Body */}
        <div className="mt-8 rounded-3xl border border-indigo-100 bg-white/95 p-6 shadow-sm sm:p-10">
          {(post.content || []).length > 0 ? (
            <div className="space-y-6">
              {post.content.map((block, idx) => {
                if (block.type === "heading") {
                  return (
                    <h2
                      key={idx}
                      className="pt-2 text-2xl font-extrabold tracking-tight text-slate-900"
                    >
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "paragraph") {
                  return (
                    <p key={idx} className="text-base leading-relaxed text-slate-700">
                      {block.text}
                    </p>
                  );
                }
                if (block.type === "list") {
                  return (
                    <ul key={idx} className="space-y-2.5 pl-1">
                      {block.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1f3fae]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === "numbered") {
                  return (
                    <ol key={idx} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {block.items.map((item, i) => (
                        <li
                          key={item.title}
                          className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
                        >
                          <span className="text-xs font-bold text-[#1f3fae]">
                            0{i + 1} / {item.title}
                          </span>
                          <p className="mt-1 text-sm text-slate-600">{item.text}</p>
                        </li>
                      ))}
                    </ol>
                  );
                }
                if (block.type === "callout") {
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-indigo-200/80 bg-indigo-50/60 p-5"
                    >
                      <div className="flex items-center gap-2 text-sm font-bold text-[#1f3fae]">
                        <BookOpen className="h-4 w-4" />
                        {block.title}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                        {block.text}
                      </p>
                    </div>
                  );
                }
                return null;
              })}
            </div>
          ) : (
            <p className="text-sm text-slate-600">{post.excerpt}</p>
          )}

          {/* Tags */}
          {(post.tags || []).length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2 border-t border-slate-100 pt-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Related Course CTA */}
        {relatedCourse && (
          <section className="mt-8 flex flex-col justify-between gap-4 rounded-3xl border border-indigo-200 bg-white/95 p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
            <div>
              <span className="text-xs font-bold tracking-wider text-[#1f3fae] uppercase">
                Recommended Program
              </span>
              <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                {relatedCourse.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {relatedCourse.duration} · {relatedCourse.mode} · {relatedCourse.category}
              </p>
            </div>
            <a
              href={`/courses/${encodeURIComponent(relatedCourse.slug)}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1f3fae] px-6 py-3 text-sm font-semibold text-white hover:bg-[#182f85]"
            >
              View Course <ArrowRight className="h-4 w-4" />
            </a>
          </section>
        )}

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-extrabold text-slate-900">More Guides</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {relatedPosts.map((item) => (
                <a
                  key={item.slug}
                  href={`/blog/${encodeURIComponent(item.slug)}`}
                  className="group rounded-2xl border border-indigo-100 bg-white/95 p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300"
                >
                  <span className="text-[11px] font-semibold text-[#1f3fae]">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-[#1f3fae]">
                    {item.title}
                  </h3>
                  <span className="mt-3 inline-block text-xs font-semibold text-slate-500">
                    {item.readTime} →
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}