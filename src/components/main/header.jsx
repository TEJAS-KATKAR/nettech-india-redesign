import { useState } from "react";
import { ArrowRight } from "lucide-react";
import logo from '../../assets/logo.webp'

const links = [
  { name: "Home", href: "/" },
  {
    name: " Courses",
    items: [
      { name: "Data Science with AI", items: ["Diploma in Data Science", "Diploma in Data Science & Data Analytics with AI"] },
      { name: "Data Analytics with AI", items: ["Diploma in Data Analytics", "Diploma in Data Science & Data Analytics with AI"] },
      { name: "Cyber Security with AI" },
      { name: "Advanced Cyber Security", items: ["CISA Certification", "CISM Certification", "CISSP Training", "GRC Certification", "SOC Analyst"] },
      { name: "Full Stack Dev", items: ["Full Stack Web Dev", "Full Stack Python", "Full Stack Python + Django", "Full Stack Java", "MERN Stack"] },
      { name: "Cloud Computing with AI" },
      { name: "Digital Marketing with AI" },
      { name: "Software Testing with AI" },
      { name: "Software Courses" },
      { name: "Networking" },
      { name: "CAD/CAM/CAE" },
      { name: "Accounts Finance" },
      { name: "SAP Certification" },
      { name: "Fashion Courses", items: ["Fashion & Apparel Design", "Fashion Illustration", "Fashion Photography"] },
    ],
  },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
  { name: "Placement", href: "/placement" },
  { name: "Blog", href: "/blog" },
];

const Chevron = ({ direction = "down", open = false }) => (
  <svg
    aria-hidden="true"
    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${direction === "right" ? "-rotate-90" : open ? "rotate-180" : ""}`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const courseHref = (name) =>
  `/courses/${encodeURIComponent(
    name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  )}`;

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);

  return (
    <header className="relative z-50 pt-3 lg:pt-6">
      <nav className="relative mx-auto flex h-16 w-[92%] items-center justify-between rounded-full border border-indigo-100 bg-white/80 pl-5 pr-2.5 shadow-lg shadow-indigo-900/5 backdrop-blur-md lg:w-[88%] lg:pl-8 2xl:h-[72px] min-[1800px]:h-[86px]">
        <a href="/" className="flex shrink-0 items-center gap-2" aria-label="NetTech India home">
          <img src={logo} alt="" className="h-11 w-auto min-[1800px]:h-9" />
          <span className="whitespace-nowrap text-lg font-light text-slate-900 min-[1800px]:text-xl">
            <b className="font-bold text-[20px]">NetTech</b> India
          </span>
        </a>

        <span className="hidden h-9 w-px bg-slate-200 xl:block" />

        {/* Desktop Skill Courses and nested flyouts are hover-only. */}
        <ul className="hidden items-center gap-4 text-sm font-medium text-slate-800 lg:flex xl:gap-8 2xl:gap-11 min-[1800px]:text-[17px]">
          {links.map((link) => (
            <li key={link.name} className={`relative ${link.items ? 'group/courses' : ''}`}>
              {link.items ? (
                <button
                  type="button"
                  className="flex cursor-default items-center gap-1.5 whitespace-nowrap py-3 hover:text-blue-800"
                  aria-haspopup="true"
                >
                  {link.name}
                  <Chevron />
                </button>
              ) : (
                <a href={link.href} className="flex items-center gap-1.5 whitespace-nowrap py-3 hover:text-blue-800">
                  {link.name}
                </a>
              )}

              {link.items && (
                <ul className="invisible absolute left-0 top-full z-[60] w-72 rounded-2xl border border-indigo-100 bg-white p-2 opacity-0 shadow-xl transition duration-150 group-hover/courses:visible group-hover/courses:opacity-100">
                  {link.items.map((category) => (
                    <li key={category.name} className={`relative ${category.items ? 'group/category' : ''}`}>
                      {category.items ? (
                        <>
                          <button
                            type="button"
                            className="flex w-full cursor-default items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-indigo-50 hover:text-blue-800"
                            aria-haspopup="true"
                          >
                            <span>{category.name}</span>
                            <Chevron direction="right" />
                          </button>
                          <ul className="invisible absolute left-[calc(100%-1px)] top-0 z-[70] w-80 rounded-2xl border border-indigo-100 bg-white p-2 opacity-0 shadow-xl transition duration-150 group-hover/category:visible group-hover/category:opacity-100">
                            {category.items.map((course) => (
                              <li key={course}>
                                <a href={courseHref(course)} className="block rounded-xl px-3 py-2.5 hover:bg-indigo-50 hover:text-blue-800">
                                  {course}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <a href={courseHref(category.name)} className="block rounded-xl px-3 py-2.5 hover:bg-indigo-50 hover:text-blue-800">
                          {category.name}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="/contact" className="hidden whitespace-nowrap rounded-full bg-[#1f3fae] px-6 py-3 text-sm font-medium text-white hover:bg-[#182f85] sm:block min-[1800px]:px-9 min-[1800px]:py-4 min-[1800px]:text-[17px]">
            <span className="inline-flex items-center gap-2">
              Quick Enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-11 w-11 place-items-center rounded-full text-2xl text-slate-900 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile drawer uses buttons to expand parent categories. */}
        {menuOpen && (
          <ul className="absolute inset-x-0 top-full z-[60] mt-2 max-h-[75vh] overflow-y-auto rounded-3xl border border-indigo-100 bg-white p-4 font-medium text-slate-800 shadow-xl lg:hidden">
            {links.map((link) => (
              <li key={link.name}>
                {link.items ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setCoursesOpen(!coursesOpen);
                        setOpenCategory(null);
                      }}
                      className="flex w-full items-center justify-between px-3 py-3"
                      aria-expanded={coursesOpen}
                    >
                      {link.name}
                      <Chevron open={coursesOpen} />
                    </button>
                    {coursesOpen && (
                      <ul className="pb-2">
                        {link.items.map((category) => (
                          <li key={category.name}>
                            {category.items ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => setOpenCategory(openCategory === category.name ? null : category.name)}
                                  className="flex w-full items-center justify-between px-6 py-2.5 text-left text-sm text-slate-700"
                                  aria-expanded={openCategory === category.name}
                                >
                                  {category.name}
                                  <Chevron open={openCategory === category.name} />
                                </button>
                                {openCategory === category.name && (
                                  <ul className="pb-1">
                                    {category.items.map((course) => (
                                      <li key={course}>
                                        <a href={courseHref(course)} onClick={() => setMenuOpen(false)} className="block px-9 py-2 text-sm text-slate-600 hover:text-blue-800">
                                          {course}
                                        </a>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </>
                            ) : (
                              <a href={courseHref(category.name)} onClick={() => setMenuOpen(false)} className="block px-6 py-2.5 text-sm text-slate-700 hover:text-blue-800">
                                {category.name}
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <a href={link.href} onClick={() => setMenuOpen(false)} className="block px-3 py-3">{link.name}</a>
                )}
              </li>
            ))}
            <li className="sm:hidden">
              <a href="/contact" onClick={() => setMenuOpen(false)} className="mt-2 block rounded-full bg-[#1f3fae] py-3 text-center text-white">
                <span className="inline-flex items-center gap-2">
                  Quick Enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}

export default Header
