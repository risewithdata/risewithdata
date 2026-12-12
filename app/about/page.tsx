'use client';

import { useState } from 'react';
import { NavigationBar } from '@features/home/components/NavigationBar.client';
import { Footer } from '@features/home/components/Footer';

const HIGHLIGHT = 'bg-[linear-gradient(transparent_55%,rgba(196,138,40,0.3)_55%)] px-0.5 font-bold text-slate-900';

const PILLARS = [
  {
    title: 'Hands-on learning',
    text: 'Work hands-on with datasets, reports and analytics problems.',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />,
  },
  {
    title: 'Mentor-led cohorts',
    text: 'Learn directly from industry experts in Data & AI roles.',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />,
  },
  {
    title: 'Career outcomes',
    text: 'Build job-ready skills that turn into opportunities.',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
      </>
    ),
  },
];

const PEOPLE: {
  tag: string;
  name: string;
  photo?: string;
  initials: string;
  linkedin: string;
  role: string;
  bio: string;
}[] = [
  {
    tag: 'Team',
    name: 'Leland Shamo',
    photo: '/Advisor1.jpeg',
    initials: 'LS',
    linkedin: 'https://www.linkedin.com/in/leland-c-shamo/',
    role: 'CEO, Rise With Data · Sr. Manager, Talent Acquisition Operations & People Analytics, Renuity',
    bio: 'Ex-Marine and workforce planning leader with 25+ years of experience building recruiting teams and People Analytics models at Renuity, Chewy, Misfits Market, and Carvana.',
  },
  {
    tag: 'Team',
    name: 'Ranjana Chowdaiah',
    photo: '/rajana.jpeg',
    initials: 'RC',
    linkedin: 'https://www.linkedin.com/in/ranjana-b-8b109027/',
    role: 'Lead Trainer, Rise With Data · Business Intelligence & Analytics Consultant, Xerox (Ex- Deloitte, Cisco)',
    bio: 'Lead Trainer at RiseWithData. Business Intelligence and Analytics Consultant at Xerox with deep expertise in Power BI, data modeling, and enterprise reporting. Brings real-world BI project experience to every session.',
  },
  {
    tag: 'Advisor',
    name: 'Chay Farrell Matney',
    photo: '/Chay.png',
    initials: 'CM',
    linkedin: 'https://www.linkedin.com/in/cpieper/',
    role: 'Director, Human Resources, Griffith Foods (Ex- Target, Chewy)',
    bio: 'Strategic HR executive with 17+ years aligning people strategy with business goals.',
  },
  {
    tag: 'Advisor',
    name: 'Brack Sullivan',
    photo: '/Headshot.png',
    initials: 'BS',
    linkedin: 'https://www.linkedin.com/in/brack-s-3882722/',
    role: 'Head of Talent Acquisition, Lyric (Ex- Github,  Home Depot, Walt Disney)',
    bio: 'Global talent acquisition executive with 20+ years of experience in enterprise talent strategy.',
  },
];

const TABS = [
  { id: 'mission', label: 'Our Mission' },
  { id: 'team', label: 'Our Team & Advisors' },
] as const;

export default function AboutPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('mission');

  return (
    <>
      <NavigationBar />

      <main className="bg-white">
        <section className="mx-auto max-w-6xl px-6 pb-16 pt-10">

          <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand-700">About Us</span>
          <h1 className="mt-2 max-w-[20ch] text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            <span className="text-brand-600">Mostly free</span> live training.{' '}
            <span className="text-brand-600">People over profits.</span>
          </h1>

          {/* Tabs */}
          <div role="tablist" className="mb-7 mt-5 inline-flex rounded-full bg-[#f4f1ea] p-1.5">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500 ${
                  tab === t.id ? 'bg-white text-slate-900 shadow' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Our Mission */}
          {tab === 'mission' && (
            <div role="tabpanel" className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
              <div className="space-y-3 text-justify text-base leading-relaxed text-slate-600 hyphens-auto">
                <p>
                  Great talent is everywhere. Access to quality training and mentorship isn&apos;t.{' '}
                  <strong className="text-slate-900">Rise with Data exists to close that gap</strong> by giving
                  motivated people the skills to succeed in today&apos;s job market. Our trainings are{' '}
                  <span className={HIGHLIGHT}>mostly free</span>, by design: we put{' '}
                  <span className={HIGHLIGHT}>people before profits</span>.
                </p>
                <p>
                  We run <strong className="text-slate-900">live, online training</strong> that connects traditional
                  education with the practical skills employers look for. Our expert-led sessions, hands-on projects
                  and supportive community help participants build confidence, create portfolio-ready work, and get
                  ready for meaningful career opportunities.
                </p>
                <p>
                  We value motivation, commitment and a willingness to learn. If you bring those, we&apos;ll help you
                  build the knowledge and mindset for a better career, greater financial stability and an improved
                  quality of life.
                </p>
              </div>

              <div className="grid gap-3">
                {PILLARS.map((p) => (
                  <div key={p.title} className="flex gap-3.5 rounded-2xl border border-slate-200/70 bg-slate-50 px-4 py-3.5">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-50">
                      <svg className="h-5 w-5 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        {p.icon}
                      </svg>
                    </div>
                    <div>
                      <p className="text-[15px] font-bold text-slate-900">{p.title}</p>
                      <p className="text-sm text-slate-600">{p.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Our Team & Advisors */}
          {tab === 'team' && (
            <div role="tabpanel" className="grid gap-4 md:grid-cols-2">
              {PEOPLE.map((person) => (
                <div key={person.name} className="flex flex-col gap-3 rounded-2xl border border-slate-200/70 bg-slate-50 p-5">
                  {person.photo ? (
                    <img
                      src={person.photo}
                      alt={person.name}
                      className="h-[72px] w-[72px] rounded-full object-cover ring-2 ring-brand-200"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-brand-50 text-xl font-bold text-brand-700 ring-2 ring-brand-200"
                    >
                      {person.initials}
                    </div>
                  )}
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="mb-1 inline-block rounded-full border border-brand-200 bg-brand-50 px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-brand-700">
                          {person.tag}
                        </span>
                        <p className="text-[17px] font-bold text-slate-900">{person.name}</p>
                      </div>
                      <a
                        href={person.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${person.name} on LinkedIn`}
                        className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded bg-[#0A66C2] text-[13px] font-bold text-white hover:opacity-80"
                      >
                        in
                      </a>
                    </div>
                    <p className="mt-0.5 text-[13.5px] font-medium leading-snug text-brand-700">
                      {person.role.split(' · ').map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </p>
                    <p className="mt-2 text-justify text-[13.5px] leading-relaxed text-slate-600 hyphens-auto">{person.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ================= FINAL CTA ================= */}
        <section className="mx-auto max-w-4xl px-6 py-24 text-center">

          <h2 className="text-3xl font-semibold text-slate-900">
            Ready to start your journey?
          </h2>

          <p className="mt-4 text-slate-600">
            Join a structured fellowship and build skills that matter.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-block rounded-xl bg-brand-600 px-8 py-3 text-sm font-medium text-white hover:bg-brand-700"
          >
            Get Started
          </a>

        </section>

      </main>
      <Footer />
    </>
  );
}
