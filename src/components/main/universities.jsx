import { Globe, Users, ArrowRight } from "lucide-react";

const universityFiles = import.meta.glob(
  "../../assets/universities/university*.*",
  { eager: true, import: "default", query: "?url" }
);

const CERTIFICATIONS = Object.entries(universityFiles)
  .map(([path, src]) => {
    const match = path.match(/university(\d+)\.[^.]+$/);
    if (!match) return null;

    const id = Number(match[1]);
    return { id, src, alt: `University Partner ${id}` };
  })
  .filter(Boolean)
  .sort((a, b) => a.id - b.id);

// Split 20 logos into two rows of 10
const TOP_ROW = CERTIFICATIONS.slice(0, 10);
const BOTTOM_ROW = CERTIFICATIONS.slice(10, 20);

export default function Universities() {
  return (
    <section className="relative w-full overflow-hidden py-16 lg:py-24">
      <style>{`
        @keyframes slide-left {
          from { transform: translateX(0%); }
          to { transform: translateX(-50%); }
        }
        @keyframes slide-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0%); }
        }

        .scroll-left {
          animation: slide-left 60s linear infinite;
        }
        .scroll-right {
          animation: slide-right 60s linear infinite;
        }

        {/* 
          /* Pause both rows when user hovers over the section */
          .marquee-box:hover .scroll-left,
          .marquee-box:hover .scroll-right {
            animation-play-state: paused;
          }
          */}

        .text-outline-blue {
          color: transparent;
          -webkit-text-stroke: 1.5px #3b5bdb;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">
            Global Academic Recognition
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Certifications Valued by{" "}
            <span className="text-outline-blue block sm:inline">
              Top Universities
            </span>
          </h2>
        </div>

        {/* Two Opposite-Direction Scrolling Rows */}
        <div className="marquee-box relative mt-12 flex flex-col gap-5 overflow-hidden">
          {/* Row 1: Scrolls Left */}
          <div className="flex w-max scroll-left gap-5">
            {[...TOP_ROW, ...TOP_ROW].map((item, idx) => (
              <div
                key={`top-${item.id}-${idx}`}
                className="group flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md sm:h-24 sm:w-48"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="max-h-12 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-110 sm:max-h-14"
                />
              </div>
            ))}
          </div>

          {/* Row 2: Scrolls Right */}
          <div className="flex w-max scroll-right gap-5">
            {[...BOTTOM_ROW, ...BOTTOM_ROW].map((item, idx) => (
              <div
                key={`bottom-${item.id}-${idx}`}
                className="group flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md sm:h-24 sm:w-48"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="max-h-12 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-110 sm:max-h-14"
                />
              </div>
            ))}
          </div>

          {/* Soft left/right fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#f6f8ff] to-transparent sm:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#f6f8ff] to-transparent sm:w-28" />
        </div>

        {/* Bottom Callout Bar */}
        <div className="mx-auto mt-12 flex max-w-4xl flex-col items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/80 px-6 py-5 shadow-md backdrop-blur-md sm:flex-row sm:px-8">
          <div className="text-center sm:text-left">
            <p className="text-sm text-slate-600">
              Expanding our network with more leading universities —
            </p>
            <p className="mt-1 flex items-center justify-center gap-2 text-base font-bold text-slate-900 sm:justify-start">
              <Globe className="h-4 w-4 text-indigo-600" />
              Get a Globally Recognized Certificate
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800"
            >
              Enroll Now
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/placement"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-400 hover:text-indigo-700"
            >
              <Users className="h-4 w-4" />
              Placements
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
