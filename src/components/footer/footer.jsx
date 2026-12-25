import React from 'react'
import { ArrowRight, Mail } from 'lucide-react'
import logo from '../../assets/logo.webp'

const courses = [
  'Data Science & AI',
  'Cyber Security & Ethical Hacking',
  'Cloud Computing & DevOps',
  'Fullstack Web Development',
  'Digital Marketing with AI',
  'MERN Stack Development',
]

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Courses', href: '/courses' },
  { label: 'Blog', href: '/blog' },
  { label: 'Placement', href: '/placement' },
  { label: 'Contact Us', href: '/contact' },
]

const emails = ['info@nettechindia.com', 'hr@nettechindia.com', 'placement@nettechindia.com']

// Replace each '#' with the real profile link
const socials = [
  { name: 'Facebook', url: '#', icon: <path d="M14 8h3V4h-3c-3 0-5 2-5 5v2H6v4h3v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z" /> },
  { name: 'Instagram', url: '#', icon: <path fill="none" stroke="currentColor" strokeWidth="2" d="M8 3h8a5 5 0 015 5v8a5 5 0 01-5 5H8a5 5 0 01-5-5V8a5 5 0 015-5zm4 5a4 4 0 100 8 4 4 0 000-8zm5.5-1.5h.01" /> },
  { name: 'LinkedIn', url: '#', icon: <path d="M4 9h4v12H4zM6 3a2 2 0 110 4 2 2 0 010-4zM10 9h4v2c.6-1.200 2-2.300 4-2.300 3 0 4 2 4 5V21h-4v-6.500c0-1.500-.4-2.500-1.800-2.500-1.600 0-2.200 1.100-2.200 2.700V21h-4z" /> },
  { name: 'YouTube', url: '#', icon: <path d="M23 7a3 3 0 00-2-2c-2-.5-9-.5-9-.5S5 4.500 3 5a3 3 0 00-2 2c-.5 2-.5 5-.5 5s0 3 .5 5a3 3 0 002 2c2 .5 9 .5 9 .5s7 0 9-.5a3 3 0 002-2c.5-2 .5-5 .5-5s0-3-.5-5zM10 15.500v-7l6 3.500z" /> },
]

const heading = 'mb-5 text-sm font-bold tracking-wide text-white lg:text-base'
const link = 'transition hover:text-white'

const Footer = () => {
  return (
    <footer className="mt-10 bg-[#07090f] text-slate-400">
      <div className="mx-auto w-[92%] py-12 lg:w-[90%] lg:py-16">
        {/* Top */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-10 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white p-1.5">
                <img src={logo} alt="" className="max-h-full max-w-full object-contain" />
              </span>
              <span className="text-2xl font-bold text-white lg:text-3xl">NetTech India</span>
            </div>
            <p className="mt-4 max-w-lg text-sm leading-relaxed lg:text-base">
              Empowering professionals through industry-aligned tech education, certifications, and placement assistance.
            </p>
          </div>

          <a href="/contact" className="flex w-fit items-center gap-3 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-indigo-100">
            Book a Free Demo <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 py-10 text-sm lg:grid-cols-4">
          <div>
            <h3 className={heading}>TRENDING COURSES</h3>
            <ul className="list-disc space-y-3 pl-4 marker:text-slate-600">
              {courses.map((c) => <li key={c}><a href="/courses" className={link}>{c}</a></li>)}
            </ul>
          </div>

          <div>
            <h3 className={heading}>QUICK LINKS</h3>
            <ul className="list-disc space-y-3 pl-4 marker:text-slate-600">
              {quickLinks.map((q) => <li key={q.href}><a href={q.href} className={link}>{q.label}</a></li>)}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h3 className={heading}>CONTACT</h3>
            <ul className="space-y-3">
              {emails.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`} className={`flex items-center gap-2 break-all ${link}`}>
                    <Mail className="h-4 w-4 shrink-0" /> {e}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h3 className={heading}>FOLLOW US</h3>
            <ul className="flex flex-wrap gap-3 sm:flex-col sm:items-start">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 transition hover:bg-white hover:text-slate-950">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">{s.icon}</svg>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-xs sm:text-sm md:flex-row md:justify-between">
          <p>Copyright © {new Date().getFullYear()} NetTech India. All Rights Reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {['HTML Sitemap', 'Terms & Conditions', 'Privacy Policy'].map((t) => (
              <a key={t} href="#" className={link}>{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
