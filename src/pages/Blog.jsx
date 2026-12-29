import React, { useMemo, useState } from "react";
import { Calendar, FolderOpen, MessageSquare, Search, Share2, User, X } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_TAGS, blogsData } from "../data/blogsData";

const WavyUnderline = () => (
  <svg
    aria-hidden="true"
    className="mt-1 h-2 w-10 text-[#1f3fae]"
    viewBox="0 0 48 8"
    fill="none"
  >
    <path
      d="M1 4.5C5 1 9 8 13 4.5C17 1 21 8 25 4.5C29 1 33 8 37 4.5C41 1 45 8 47 4.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTag, setActiveTag] = useState("");
  const [copiedSlug, setCopiedSlug] = useState("");

  const categoryCounts = useMemo(() => {
    const counts = {};
    blogsData.forEach((post) => {
      counts[post.category] = (counts[post.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return blogsData.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      const matchesTag =
        !activeTag ||
        (post.tags || []).some(
          (t) => t.toLowerCase() === activeTag.toLowerCase()
        );

      if (!matchesCategory || !matchesTag) return false;
      if (!q) return true;

      const haystack = [
        post.title,
        post.excerpt,
        post.category,
        post.author,
        ...(post.tags || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [searchQuery, activeCategory, activeTag]);

  const handleShare = async (post) => {
    const url = `${window.location.origin}/blog/${encodeURIComponent(post.slug)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSlug(post.slug);
      setTimeout(() => setCopiedSlug(""), 1800);
    } catch {
      // Fallback if clipboard isn't allowed
    }
  };

  return (
    <main className="relative min-h-screen w-full pb-20 text-slate-900">
      <section className="mx-auto w-[92%] pt-12 lg:w-[88%] lg:pt-16">
        {/* Page Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full border border-indigo-200/80 bg-white/85 px-4 py-1 text-[11px] font-bold tracking-widest text-[#1f3fae] uppercase">
              Insights &amp; Guides
            </span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              NetTech India Blog
            </h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Roadmaps, project ideas, AI workflows, and career guides for students.
            </p>
          </div>

          {(activeCategory !== "All" || activeTag || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
                setActiveTag("");
              }}
              className="inline-flex items-center gap-1.5 self-start rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-indigo-300 hover:text-[#1f3fae]"
            >
              <X className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          )}
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Posts List */}
          <div className="space-y-6 lg:col-span-8">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => {
                const href = `/blog/${encodeURIComponent(post.slug)}`;
                return (
                  <article
                    key={post.id || post.slug}
                    className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-indigo-100/90 bg-white/90 shadow-[0_10px_32px_rgba(31,63,174,0.06)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-[0_16px_40px_rgba(31,63,174,0.1)] sm:grid-cols-12"
                  >
                    {/* Thumbnail */}
                    <a
                      href={href}
                      className="relative block h-52 overflow-hidden bg-slate-100 sm:col-span-4 sm:h-auto"
                    >
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </a>

                    {/* Content */}
                    <div className="flex flex-col justify-between p-5 sm:col-span-8 sm:p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-500">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#1f3fae]">
                            <User className="h-3.5 w-3.5" />
                            {post.author || "NetTech India"}
                          </span>
                          <span aria-hidden="true">•</span>
                          <span className="inline-flex items-center gap-1">
                            <FolderOpen className="h-3.5 w-3.5" />
                            {post.category}
                          </span>
                          <span aria-hidden="true">•</span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {post.date}
                          </span>
                        </div>

                        <h2 className="mt-2.5 text-xl font-bold leading-snug text-slate-900 transition group-hover:text-[#1f3fae]">
                          <a href={href}>{post.title}</a>
                        </h2>

                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleShare(post)}
                            aria-label={`Copy link to ${post.title}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#1f3fae]"
                          >
                            <Share2 className="h-3.5 w-3.5" />
                            {copiedSlug === post.slug ? "Copied" : "Share"}
                          </button>
                          <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                            <MessageSquare className="h-3.5 w-3.5" />
                            ({post.commentsCount ?? 0})
                          </span>
                        </div>

                        <a
                          href={href}
                          className="text-xs font-bold text-[#1f3fae] hover:underline"
                        >
                          Read Article →
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white/85 p-12 text-center">
                <h2 className="text-lg font-bold text-slate-900">
                  No articles found
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Try clearing your search, category, or tag filter.
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Search Card */}
            <div className="rounded-3xl border border-indigo-100 bg-white/90 p-6 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">Search</h3>
              <WavyUnderline />
              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-4 flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#1f3fae]"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-[#1f3fae] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#182f85]"
                >
                  Search
                </button>
              </form>
            </div>

            {/* Categories Card */}
            <div className="rounded-3xl border border-indigo-100 bg-white/90 p-6 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">Categories</h3>
              <WavyUnderline />
              <ul className="mt-4 divide-y divide-slate-100 text-sm">
                {BLOG_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  const count =
                    category === "All"
                      ? blogsData.length
                      : categoryCounts[category] || 0;
                  return (
                    <li key={category}>
                      <button
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        className={`flex w-full items-center justify-between py-2.5 text-left transition ${
                          isActive
                            ? "font-bold text-[#1f3fae]"
                            : "text-slate-700 hover:text-[#1f3fae]"
                        }`}
                      >
                        <span>&gt; {category}</span>
                        <span className="text-xs text-slate-400">({count})</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Recent Posts Card */}
            <div className="rounded-3xl border border-indigo-100 bg-white/90 p-6 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">Recent Posts</h3>
              <WavyUnderline />
              <ul className="mt-4 space-y-3 text-sm">
                {blogsData.slice(0, 4).map((post) => (
                  <li key={post.slug}>
                    <a
                      href={`/blog/${encodeURIComponent(post.slug)}`}
                      className="block leading-snug text-slate-700 transition hover:text-[#1f3fae]"
                    >
                      &gt; {post.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tag Clouds Card */}
            <div className="rounded-3xl border border-indigo-100 bg-white/90 p-6 shadow-xs">
              <h3 className="text-lg font-bold text-slate-900">Tag Clouds</h3>
              <WavyUnderline />
              <div className="mt-4 flex flex-wrap gap-2">
                {BLOG_TAGS.map((tag) => {
                  const isActive =
                    activeTag.toLowerCase() === tag.toLowerCase();
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() =>
                        setActiveTag((prev) =>
                          prev.toLowerCase() === tag.toLowerCase() ? "" : tag
                        )
                      }
                      className={`rounded-lg border px-2.5 py-1 text-xs transition ${
                        isActive
                          ? "border-[#1f3fae] bg-[#1f3fae] font-semibold text-white"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-indigo-300 hover:text-[#1f3fae]"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}