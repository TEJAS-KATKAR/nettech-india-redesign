import React, { useState } from "react";
import {Mail,Phone,MapPin,Send,CheckCircle2,Sparkles,Clock,} from "lucide-react";
import Branches from "../components/main/branches";

const BRANCH_ADDRESSES = {
  Thane: {
    label: "Thane Centre",
    address:
      "1st Floor, Ratnamani Building, Dada Patil Wadi, Opp ICICI ATM, Near Platform No.1, Thane West, Maharashtra 400602",
    phone:"9870803004 / 5"
  },
  Andheri: {
    label: "Andheri Centre",
    address:
      "Business Square, 1st Floor, Block No. 101, Next PS Derma World, Andheri West, Mumbai – 400058",
    phone:"7304639164 / 5"
  },
  Dadar: {
    label: "Dadar Centre",
    address:
      "356/A, Rukmini Niketan, 1st Floor, Ranade Road, Next to Post Office, Dadar West, Mumbai 400028",
    phone:"9324826104 / 9321487176"
  },
  Nerul: {
    label: "Nerul Centre",
    address:
      "302, A Wing, Om Shivam Center, Sector 20, Above Akash Tutorial, Opposite Nerul Station, Nerul West – 400706",
    phone:"9372435654 / 9372438197"
  },
  Kalyan: {
    label: "Kalyan Centre",
    address:
      "101 Chandulal Joshi Plaza, Above JK Burger, Opp Kalyan Railway Reservation Office, Kalyan West – 421301",
    phone:"9967090858 / 9967939858"
  },
  Borivali: {
    label: "Borivali Centre",
    address:
      "201, 2nd Floor, Goyal Shopping Center, A Wing, Opp Borivali Railway Station, Platform No. 3, Mumbai – 400092",
    phone:"9167866186 / 9167866163"
  },
  Ghatkopar: {
    label: "Ghatkopar Centre",
    address:
      "102, Vishal Pantnagar CHS Ltd. Building no. 136, Near Vanita Vikas School, Pantnagar, Ghatkopar East, Mumbai – 400077",
    phone:"9769761434 / 9769761464"
  },
  "Pune (Coming Soon)": {
    label: "Pune Centre",
    address: "Coming Soon — address will be announced shortly.",
    phone:""
  },
};

const BRANCHES = Object.keys(BRANCH_ADDRESSES);

const COURSES = [
  "Data Science with AI",
  "Cyber Security with AI",
  "Web Development",
  "Cloud Computing with AI",
  "Hardware & Networking",
  "Accounts & Finance",
  "CAD/CAM/CAE",
  "SAP Certification",
  "Digital Marketing with AI",
  "AI & Machine Learning",
  "Mobile App Development",
];

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  branch: "Thane",
  course: "Data Science with AI",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const selectedBranch =
    BRANCH_ADDRESSES[formData.branch] || BRANCH_ADDRESSES.Thane;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Frontend-only mock submit (no backend required)
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setSubmitted(false);
  };

  return (
    <main className="relative w-full overflow-hidden text-slate-900">
      <style>{`
        .text-outline-blue {
          color: transparent;
          -webkit-text-stroke: 1.5px #3b5bdb;
        }
        @media (max-width: 640px) {
          .text-outline-blue {
            -webkit-text-stroke: 1px #3b5bdb;
          }
        }
      `}</style>

      {/* Subtle hairline background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(99,102,241,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,241,0.08) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* ============================================================
            1. HERO HEADING
        ============================================================ */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/85 px-4 py-1.5 text-xs font-semibold tracking-wider text-indigo-700 uppercase shadow-sm backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            Contact Us
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Get in{" "}
            <span className="text-outline-blue inline-block">Touch</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Have questions about our courses, batch timings, or placements? Pick
            your preferred branch below and send us a quick enquiry—our team
            will reach out shortly.
          </p>
        </section>

        {/* ============================================================
            2. CONTACT FORM + QUICK INFO (Now on top)
        ============================================================ */}
        <section
          id="enquiry-form"
          className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left: Quick Contact Info */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_10px_30px_rgba(30,41,59,0.05)] backdrop-blur-md sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-indigo-600 uppercase">
                Quick Enquiry
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Talk to Our{" "}
                <span className="text-outline-blue">Counsellors</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Select your branch in the form so your enquiry goes directly to
                the right centre. Whether you want a free demo session or fee
                details, we&apos;re here to help.
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {selectedBranch.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {selectedBranch.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Call Us</p>
                    <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                      {selectedBranch.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Email Us</p>
                    <a
                      href="mailto:info@nettechindia.com"
                      className="mt-0.5 block text-xs text-indigo-700 hover:underline sm:text-sm"
                    >
                      info@nettechindia.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Counselling Hours
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                      Mon – Sat: 9:30 AM – 7:30 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 text-xs text-indigo-900">
              <span className="font-bold">Tip:</span> Use the branch selector
              in the form to route your request directly to Thane, Andheri,
              Dadar, Nerul, Kalyan, Borivali, or Ghatkopar.
            </div>
          </div>

          {/* Right: Frontend-Only Enquiry Form */}
          <div className="rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-[0_12px_36px_rgba(30,41,59,0.06)] backdrop-blur-md sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full min-h-[340px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-slate-900">
                  Enquiry Sent!
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                  Thanks,{" "}
                  <span className="font-semibold text-slate-900">
                    {formData.name}
                  </span>
                  . Your enquiry for{" "}
                  <span className="font-semibold text-indigo-700">
                    {formData.course}
                  </span>{" "}
                  has been routed to the{" "}
                  <span className="font-semibold text-slate-900">
                    {formData.branch}
                  </span>{" "}
                  branch.
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  (Demo mode: frontend preview only — no data was actually sent.)
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 rounded-full bg-indigo-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                    />
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 9876543210"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Branch Selector */}
                  <div>
                    <label
                      htmlFor="branch"
                      className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
                    >
                      Preferred Branch *
                    </label>
                    <select
                      id="branch"
                      name="branch"
                      required
                      value={formData.branch}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                    >
                      {BRANCHES.map((branch) => (
                        <option key={branch} value={branch}>
                          {branch}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Course Selector */}
                  <div>
                    <label
                      htmlFor="course"
                      className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
                    >
                      Select Course *
                    </label>
                    <select
                      id="course"
                      name="course"
                      required
                      value={formData.course}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                    >
                      {COURSES.map((course) => (
                        <option key={course} value={course}>
                          {course}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Ask about batch timings, fees, or a free demo class..."
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1f3fae] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#182f85]"
                >
                  Submit Enquiry
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </section>

      </div>
      
      <Branches />

    </main>
  );
}