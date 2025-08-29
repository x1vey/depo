import React, { useEffect, useMemo, useRef, useState } from "react";

// NOTE: This is an original, unbranded implementation that mirrors the overall
// structure and feel of a premium speaker-coach site — hero, programs, reviews,
// about, blog highlights, and contact. Replace copy, colors, and media with your
// own brand assets. Uses Tailwind (no imports needed in this preview).

export default function SpeakerCoachSite() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("home");
  const sections = ["home", "programs", "reviews", "about", "blog", "contact"]; 
  const refs = useMemo(() => Object.fromEntries(sections.map(id => [id, React.createRef()])), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((id) => {
      const el = refs[id].current;
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [refs]);

  const scrollTo = (id) => {
    const el = refs[id]?.current;
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-zinc-900" />
            <div className="font-semibold tracking-tight">YourBrand Coaching</div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {sections.map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`capitalize hover:text-zinc-900/80 transition ${active===id?"text-zinc-900 font-semibold":"text-zinc-600"}`}
              >
                {id}
              </button>
            ))}
            <a href="#contact" onClick={(e)=>{e.preventDefault(); scrollTo("contact");}}
               className="ml-2 inline-flex items-center rounded-full border border-zinc-900 px-4 py-2 text-sm font-medium hover:bg-zinc-900 hover:text-white transition">
              Book a Call
            </a>
          </nav>
          <button className="md:hidden p-2" onClick={()=>setMobileOpen(v=>!v)} aria-label="Toggle menu">
            <div className="w-6 h-0.5 bg-zinc-900 mb-1" />
            <div className="w-6 h-0.5 bg-zinc-900 mb-1" />
            <div className="w-6 h-0.5 bg-zinc-900" />
          </button>
        </div>
        {mobileOpen && (
          <div className="md:hidden border-t border-zinc-200">
            <div className="px-4 py-3 flex flex-col gap-3">
              {sections.map((id) => (
                <button key={id} onClick={()=>scrollTo(id)} className="text-left capitalize text-zinc-700">
                  {id}
                </button>
              ))}
              <button onClick={()=>scrollTo("contact")} className="mt-2 inline-flex items-center justify-center rounded-full border border-zinc-900 px-4 py-2 text-sm font-medium hover:bg-zinc-900 hover:text-white transition">
                Book a Call
              </button>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" ref={refs.home} className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 -right-24 w-[40rem] h-[40rem] rounded-full bg-zinc-100 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-[30rem] h-[30rem] rounded-full bg-zinc-50 blur-2xl" />
        </div>
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase tracking-[0.2em] text-xs text-zinc-500 mb-5">High-impact public speaking</p>
            <h1 className="text-4xl md:text-6xl font-semibold leading-[1.1] tracking-tight">
              Speak with presence. Lead with clarity. <span className="block mt-1">Influence any room.</span>
            </h1>
            <p className="mt-6 text-lg text-zinc-600 max-w-xl">
              Tailored coaching for founders, executives, and policy leaders. Build persuasive structure, authentic presence, and a voice that moves people to action.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button onClick={()=>scrollTo("programs")} className="rounded-full bg-zinc-900 text-white px-5 py-2.5 text-sm font-medium hover:opacity-90">Explore Programs</button>
              <button onClick={()=>scrollTo("contact")} className="rounded-full border border-zinc-900 px-5 py-2.5 text-sm font-medium hover:bg-zinc-900 hover:text-white">Book a Call</button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-xs text-zinc-500">
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-zinc-900"/> TEDx coaching</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-zinc-900"/> Exec keynotes</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-zinc-900"/> Investor pitches</div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] w-full rounded-3xl bg-zinc-100 overflow-hidden shadow-xl">
              {/* Replace with your portrait/video thumbnail */}
              <div className="w-full h-full grid place-items-center text-zinc-400">Add hero image / video</div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg border border-zinc-200 p-4 w-60">
              <div className="text-xs text-zinc-500">As seen in</div>
              <div className="mt-2 flex flex-wrap gap-3 opacity-70">
                <div className="h-6 w-20 rounded bg-zinc-100"/>
                <div className="h-6 w-16 rounded bg-zinc-100"/>
                <div className="h-6 w-24 rounded bg-zinc-100"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section id="programs" ref={refs.programs} className="border-t border-zinc-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">Programs</h2>
            <p className="hidden md:block text-zinc-600 max-w-lg leading-relaxed">
              Choose a coaching track that fits your goals — from high-stakes keynotes to ongoing leadership presence.
            </p>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {title:"Powerful Presence® Program", desc:"8-week intensive to master structure, storytelling, and stagecraft.", bullets:["Weekly 1:1 coaching","Recorded practice + feedback","Final signature talk"]},
              {title:"OutLoud Corporate", desc:"In-company training for teams: messaging alignment, delivery, and Q&A.", bullets:["1 or 2-day workshops","Team story library","Leader hot-seats"]},
              {title:"Private Coaching", desc:"Bespoke sessions for urgent keynotes, TEDx, or investor pitches.", bullets:["Message & slides audit","Rehearsal sprints","Backstage support"]},
            ].map((c,i)=> (
              <div key={i} className="rounded-3xl border border-zinc-200 p-6 hover:shadow-md transition bg-white">
                <div className="text-sm uppercase tracking-[0.2em] text-zinc-500">0{i+1}</div>
                <h3 className="mt-3 text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-zinc-600">{c.desc}</p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-700">
                  {c.bullets.map((b,j)=> (
                    <li key={j} className="flex items-start gap-2"><span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-zinc-900"/> {b}</li>
                  ))}
                </ul>
                <button onClick={()=>scrollTo("contact")} className="mt-6 inline-flex rounded-full bg-zinc-900 text-white px-4 py-2 text-sm font-medium hover:opacity-90">Learn more</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS / TESTIMONIALS */}
      <ReviewsSection refProp={refs.reviews} />

      {/* ABOUT */}
      <section id="about" ref={refs.about} className="border-t border-zinc-100">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/5] w-full rounded-3xl bg-zinc-100 overflow-hidden">
              <div className="w-full h-full grid place-items-center text-zinc-400">Coach portrait</div>
            </div>
          </div>
          <div>
            <p className="uppercase tracking-[0.2em] text-xs text-zinc-500 mb-4">About</p>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">Leadership & speaker coach</h2>
            <p className="mt-4 text-zinc-600 leading-relaxed">
              I help ambitious leaders communicate with clarity and warmth — on stage, in boardrooms, and across broadcast media. My approach blends message architecture, embodied delivery, and audience psychology for results that stick.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-4 text-sm">
              {[
                "Head coach for TEDx events",
                "Coached 500+ executives",
                "Fortune 500 workshops",
                "EMEA & US time zones",
              ].map((item, idx)=> (
                <li key={idx} className="p-4 rounded-2xl border border-zinc-200 bg-white">
                  <div className="w-2 h-2 rounded-full bg-zinc-900 inline-block mr-2"/>{item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section id="blog" ref={refs.blog} className="border-t border-zinc-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">From the journal</h2>
            <a href="#" className="text-sm text-zinc-600 hover:text-zinc-900">View all</a>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[1,2,3].map((i)=> (
              <article key={i} className="rounded-3xl border border-zinc-200 overflow-hidden bg-white hover:shadow-md transition">
                <div className="aspect-[16/9] bg-zinc-100"/>
                <div className="p-5">
                  <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">Coaching</div>
                  <h3 className="mt-2 text-lg font-semibold">How to craft a talk that moves people</h3>
                  <p className="mt-2 text-sm text-zinc-600">Structure your message for impact: hook, map, proof, and call-to-action. A simple blueprint that works anywhere.</p>
                  <div className="mt-4 text-sm text-zinc-500">6 min read</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" ref={refs.contact} className="border-t border-zinc-100">
        <div className="max-w-3xl mx-auto px-4 py-16 md:py-24">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">Get in touch</h2>
          <p className="mt-4 text-zinc-600">Ready to raise your speaking game? Share a few details and we'll schedule a discovery call.</p>

          <form onSubmit={(e)=>{e.preventDefault(); alert("Form submitted (demo)");}} className="mt-8 grid grid-cols-1 gap-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Input label="First name" placeholder="Jane" />
              <Input label="Last name" placeholder="Doe" />
            </div>
            <Input type="email" label="Email" placeholder="you@company.com" />
            <Input label="Role / Company" placeholder="VP Product, Acme Inc." />
            <TextArea label="What are you preparing for?" placeholder="Keynote, TEDx, board meeting, fundraising, media appearance..." rows={5} />
            <div className="flex items-center gap-3 text-sm">
              <input id="consent" type="checkbox" className="w-4 h-4 rounded border-zinc-300" />
              <label htmlFor="consent" className="text-zinc-600">Send me occasional tips and updates</label>
            </div>
            <button className="mt-2 w-fit rounded-full bg-zinc-900 text-white px-5 py-2.5 text-sm font-medium hover:opacity-90">Request a call</button>
          </form>

          <div className="mt-12 grid md:grid-cols-3 gap-6 text-sm">
            <div className="p-5 rounded-2xl border border-zinc-200 bg-white">
              <div className="text-zinc-500">Email</div>
              <div className="mt-2 font-medium">hello@yourbrand.com</div>
            </div>
            <div className="p-5 rounded-2xl border border-zinc-200 bg-white">
              <div className="text-zinc-500">Office</div>
              <div className="mt-2 font-medium">City, Country</div>
            </div>
            <div className="p-5 rounded-2xl border border-zinc-200 bg-white">
              <div className="text-zinc-500">Follow</div>
              <div className="mt-2 font-medium">LinkedIn · YouTube · Instagram</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-zinc-500 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} YourBrand Coaching</div>
          <div className="flex items-center gap-6">
            <a className="hover:text-zinc-700" href="#">Privacy</a>
            <a className="hover:text-zinc-700" href="#">Cookies</a>
            <a className="hover:text-zinc-700" href="#">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ReviewsSection({ refProp }) {
  const [idx, setIdx] = useState(0);
  const reviews = [
    {
      quote: "Her coaching transformed my keynote. Clear structure, bold delivery, standing ovation.",
      name: "Amira S.", title: "Chief Product Officer",
    },
    {
      quote: "From nervous to natural in four weeks. Investors finally felt the vision.",
      name: "Liam K.", title: "Founder & CEO",
    },
    {
      quote: "The workshop elevated our leadership team's presence across all-hands.",
      name: "Priya R.", title: "VP People",
    },
  ];

  useEffect(()=>{
    const t = setInterval(()=> setIdx((i)=> (i+1)%reviews.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="reviews" ref={refProp} className="border-t border-zinc-100 bg-zinc-50/50">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">What clients say</h2>
          <div className="hidden md:flex items-center gap-2">
            <button onClick={()=>setIdx((i)=> (i-1+reviews.length)%reviews.length)} className="p-2 rounded-full border border-zinc-300 hover:bg-white">◀</button>
            <button onClick={()=>setIdx((i)=> (i+1)%reviews.length)} className="p-2 rounded-full border border-zinc-300 hover:bg-white">▶</button>
          </div>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {reviews.map((r,i)=> (
            <figure key={i} className={`rounded-3xl border border-zinc-200 bg-white p-6 transition ${i===idx?"shadow-md":"opacity-60"}`}>
              <blockquote className="text-zinc-800 leading-relaxed">“{r.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-zinc-500">{r.name} · {r.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Input({ label, className = "", ...props }) {
  return (
    <label className={`grid gap-1 ${className}`}>
      <span className="text-sm text-zinc-700">{label}</span>
      <input {...props} className="rounded-xl border border-zinc-300 px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900" />
    </label>
  );
}

function TextArea({ label, className = "", ...props }) {
  return (
    <label className={`grid gap-1 ${className}`}>
      <span className="text-sm text-zinc-700">{label}</span>
      <textarea {...props} className="rounded-xl border border-zinc-300 px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900" />
    </label>
  );
}
