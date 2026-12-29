import { useState } from "react";
import { ArrowRight } from "lucide-react";
import logo from '../../assets/logo.webp'

const links = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/courses" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
  { name: "Placement", href: "/placement" },
  { name: "Blog", href: "/blog" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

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

        <ul className="hidden items-center gap-4 text-sm font-medium text-slate-800 lg:flex xl:gap-8 2xl:gap-11 min-[1800px]:text-[17px]">
          {links.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="flex items-center gap-1.5 whitespace-nowrap py-3 hover:text-blue-800">
                {link.name}
              </a>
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

        {menuOpen && (
          <ul className="absolute inset-x-0 top-full z-[60] mt-2 max-h-[75vh] overflow-y-auto rounded-3xl border border-indigo-100 bg-white p-4 font-medium text-slate-800 shadow-xl lg:hidden">
            {links.map((link) => (
              <li key={link.name}>
                <a href={link.href} onClick={() => setMenuOpen(false)} className="block px-3 py-3">{link.name}</a>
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
