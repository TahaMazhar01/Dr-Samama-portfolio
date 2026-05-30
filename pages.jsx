/* global React, useReveal, useCountUp, Icon, Eyebrow, Img */
const { useState: useStateP, useEffect: useEffectP, useRef: useRefP, useMemo: useMemoP } = React;

/* =====================================================
   HOME
   ===================================================== */
function HomePage({ setPage }) {
  const ref = useReveal();

  const stats = [
    { value: 10, suffix: '+', label: 'Years of Experience' },
    { value: 5000, suffix: '+', label: 'Successful Surgeries' },
    { value: 99, suffix: '%', label: 'Patient Satisfaction' },
    { value: 24, suffix: '/7', label: 'Emergency Support' },
  ];

  const specialties = [
    { I: Icon.Knee,     name: 'Joint Replacement',   desc: 'Hip & knee replacements with rapid-recovery protocols.' },
    { I: Icon.Activity, name: 'Sports Medicine',     desc: 'Arthroscopic repair, ACL, meniscus & shoulder care.' },
    { I: Icon.Bone,     name: 'Fracture & Trauma',   desc: 'Complex fracture fixation and post-injury recovery.' },
    { I: Icon.Spine,    name: 'Spine Care',          desc: 'Disc, back & neck conditions — surgical & non-surgical.' },
  ];

  return (
    <div ref={ref} className="page-fade">
      {/* HERO */}
      <section className="relative pt-44 lg:pt-52 pb-20 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="absolute -top-32 -left-32 w-[640px] h-[640px] hero-blob opacity-70" />
        <div className="absolute -bottom-40 right-0 w-[520px] h-[520px] hero-blob opacity-40" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="reveal">
              <Eyebrow>Accepting New Patients</Eyebrow>
            </div>
            <h1 className="reveal reveal-d1 mt-5 font-display font-extrabold tracking-tight text-navy-950 text-[44px] sm:text-6xl lg:text-7xl leading-[1.02]">
              Precision orthopedic care, <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(120deg,#06b6d4,#0b1f3a)' }}>
                back to your stride.
              </span>
            </h1>
            <p className="reveal reveal-d2 mt-7 text-lg lg:text-xl text-navy-700 max-w-xl leading-relaxed">
              I'm <span className="font-semibold text-navy-900">Dr. Samama Ahmad</span> — a consultant orthopedic & joint replacement surgeon. From elite-athlete recovery to mobility-restoring joint replacements, every plan is built around your goals.
            </p>
            <div className="reveal reveal-d3 mt-8 flex flex-col sm:flex-row gap-3">
              <button onClick={() => setPage('contact')} className="btn-primary">
                Book Appointment <Icon.Arrow className="w-4 h-4" />
              </button>
              <button onClick={() => setPage('services')} className="btn-ghost">
                Explore Services
              </button>
            </div>
            <div className="reveal reveal-d4 mt-10 flex items-center gap-6">
              <div className="flex -space-x-2">
                {[
                  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=faces',
                  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=80&h=80&fit=crop&crop=faces',
                  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=faces',
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=faces',
                ].map((u, i) => (
                  <img key={i} src={u} alt="patient" className="w-9 h-9 rounded-full border-2 border-white object-cover" />
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1 text-amber-500">
                  {[0,1,2,3,4].map((i) => <Icon.Star key={i} className="w-4 h-4" />)}
                  <span className="text-navy-900 font-bold ml-1">4.9</span>
                </div>
                <div className="text-navy-600">from 1,200+ patient reviews</div>
              </div>
            </div>
          </div>

          {/* Image side */}
          <div className="lg:col-span-5">
            <div className="reveal reveal-right reveal-d2 relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-teal-400/40 via-teal-200/30 to-navy-200/30 blur-2xl" />
              <div className="relative rounded-[1.75rem] overflow-hidden shadow-lift bg-navy-100 aspect-[4/5]">
                <Img
                  src="DR%20Samama.jpeg"
                  alt="Dr. Samama Ahmad in clinic setting"
                  className="w-full h-full object-cover"
                  fallbackLabel="DOCTOR · CLINIC PORTRAIT"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                <div className="absolute left-5 right-5 bottom-5 text-white">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-teal-200 font-semibold">Consulting at</div>
                  <div className="font-display font-bold text-xl mt-1">CMH Lahore</div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="hidden sm:flex absolute -left-6 bottom-36 glass-card float rounded-2xl px-4 py-3 items-center gap-3 glow-pulse">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 grid place-items-center"><Icon.Shield className="w-5 h-5" /></div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.16em] text-navy-500 font-semibold">Board Certified</div>
                  <div className="text-sm font-bold text-navy-900">FCPS · Ortho Surgery</div>
                </div>
              </div>
              <div className="hidden sm:flex absolute -right-6 bottom-16 glass-card float float-d2 rounded-2xl px-4 py-3 items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy-700 grid place-items-center"><Icon.Heart className="w-5 h-5" /></div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.16em] text-navy-500 font-semibold">Patients Served</div>
                  <div className="text-sm font-bold text-navy-900">5,000+ Surgeries</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <StatsBand stats={stats} />

      {/* SPECIALTIES */}
      <section className="py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="reveal max-w-2xl">
              <Eyebrow>Core Expertise</Eyebrow>
              <h2 className="mt-4 font-display font-extrabold text-4xl lg:text-5xl tracking-tight text-navy-950">
                Specialties built around your recovery.
              </h2>
            </div>
            <button onClick={() => setPage('services')} className="reveal reveal-d1 btn-ghost self-start">
              All Services <Icon.Arrow className="w-4 h-4" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {specialties.map((s, i) => (
              <div
                key={s.name}
                className={`reveal reveal-d${i+1} glass-card shine-hover tilt-hover group relative rounded-2xl p-7 overflow-hidden`}
              >
                <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-teal-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />
                <div className="relative w-14 h-14 rounded-2xl grid place-items-center text-teal-600 bg-teal-50/80 group-hover:bg-navy-900 group-hover:text-teal-300 transition-all duration-300">
                  <s.I className="w-7 h-7" />
                </div>
                <div className="relative mt-5">
                  <h3 className="font-display font-bold text-xl text-navy-900">{s.name}</h3>
                  <p className="text-sm text-navy-600 mt-2 leading-relaxed">{s.desc}</p>
                </div>
                <button onClick={() => setPage('services')} className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 group-hover:text-teal-500 transition">
                  Learn more <Icon.Arrow className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY ME / VALUES */}
      <ValuesBand />

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="reveal relative overflow-hidden rounded-3xl bg-navy-950 text-white p-10 lg:p-14">
            <div className="absolute -right-32 -top-32 w-[400px] h-[400px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(6,182,212,.55), transparent 60%)' }} />
            <div className="relative grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <Eyebrow light>Start Today</Eyebrow>
                <h3 className="mt-4 font-display font-extrabold text-3xl lg:text-5xl tracking-tight">
                  Ready to move <span className="text-teal-300">without pain</span>?
                </h3>
                <p className="mt-4 text-navy-200 max-w-lg">
                  Book a one-on-one consultation. Most patients leave the first visit with a clear, jargon-free plan.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 lg:justify-end">
                <button onClick={() => setPage('contact')} className="btn-primary !bg-teal-500 hover:!bg-teal-400">
                  Book Appointment <Icon.Arrow className="w-4 h-4" />
                </button>
                <a href="tel:+922135000000" className="btn-ghost !bg-transparent !text-white !border-white/30 hover:!border-teal-300 hover:!text-teal-300">
                  <Icon.Phone className="w-4 h-4" /> +92 213 500 0000
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatsBand({ stats }) {
  const wrap = useRefP(null);
  const [start, setStart] = useStateP(false);
  useEffectP(() => {
    if (!wrap.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStart(true); }, { threshold: .3 });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={wrap} className="relative">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="hairline" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => <StatCard key={i} {...s} start={start} delay={i*180} />)}
        </div>
        <div className="hairline" />
      </div>
    </section>
  );
}

function StatCard({ value, suffix, label, start, delay }) {
  const [go, setGo] = useStateP(false);
  useEffectP(() => { if (start) { const t = setTimeout(() => setGo(true), delay); return () => clearTimeout(t); } }, [start, delay]);
  const n = useCountUp(value, { start: go, duration: 1600 });
  return (
    <div className="glass-card shine-hover p-8 lg:p-10">
      <div className="font-display font-extrabold tabular text-4xl lg:text-5xl tracking-tight stat-number">
        {n.toLocaleString()}<span style={{WebkitTextFillColor:'#06b6d4',color:'#06b6d4'}}>{suffix}</span>
      </div>
      <div className="mt-2 text-sm uppercase tracking-[0.14em] font-semibold text-navy-500">{label}</div>
    </div>
  );
}

function ValuesBand() {
  const items = [
    { I: Icon.Shield,  title: 'Evidence-based',   text: 'Treatments grounded in current orthopedic research and surgical best-practice.' },
    { I: Icon.Heart,   title: 'Patient-first',    text: 'Decisions made with you — clear options, honest trade-offs, no surprises.' },
    { I: Icon.Award,   title: 'Outcome-focused',  text: 'Recovery measured by what matters: pain-free movement and quality of life.' },
  ];
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <div key={it.title} className={`reveal reveal-d${i+1} glass-card shine-hover rounded-2xl p-8`}>
              <div className="w-12 h-12 rounded-xl bg-navy-900 text-teal-300 grid place-items-center"><it.I className="w-6 h-6" /></div>
              <h3 className="font-display font-bold text-xl mt-5 text-navy-900">{it.title}</h3>
              <p className="text-sm text-navy-600 mt-2 leading-relaxed">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   ABOUT
   ===================================================== */
function AboutPage({ setPage }) {
  const ref = useReveal();
  const timeline = [
    { year: '2010', title: 'MBBS — Dow University of Health Sciences',     place: 'Karachi, Pakistan',  body: 'Graduated with honors. Top-decile clinical performance in orthopedic & general surgery rotations.' },
    { year: '2014', title: 'Residency — Aga Khan University Hospital',     place: 'Karachi, Pakistan',  body: 'Completed Orthopedic Surgery residency with rotations in trauma, arthroplasty, and pediatric orthopedics.' },
    { year: '2017', title: 'FCPS Orthopedic Surgery',                       place: 'College of Physicians & Surgeons Pakistan', body: 'Board certified specialist. Thesis on minimally invasive ACL reconstruction outcomes.' },
    { year: '2019', title: 'Fellowship — Joint Replacement & Arthroscopy', place: 'Royal Orthopaedic Hospital, UK', body: 'Advanced training in robotic-assisted joint replacement and complex revision arthroplasty.' },
    { year: '2021', title: 'Consultant Orthopedic Surgeon',                 place: 'CMH Lahore', body: 'Founded a comprehensive joint, sports & trauma clinic with a focus on rapid-recovery protocols.' },
    { year: '2024', title: 'Visiting Faculty — Sports Medicine',            place: 'International Conferences', body: 'Invited speaker on arthroscopic shoulder reconstruction and athlete return-to-play frameworks.' },
  ];
  const memberships = [
    'Pakistan Orthopaedic Association',
    'American Academy of Orthopaedic Surgeons (AAOS)',
    'International Society of Arthroscopy (ISAKOS)',
    'Asia Pacific Orthopaedic Association',
    'Royal College of Surgeons (RCS) — Affiliate',
    'World Orthopaedic Concern',
  ];
  return (
    <div ref={ref} className="page-fade pt-24 md:pt-36 lg:pt-44 pb-20">
      {/* Bio */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 reveal">
          <div className="relative rounded-[1.75rem] overflow-hidden shadow-lift bg-navy-100 aspect-[4/5]">
            <Img
              src="DR%20Samama.jpeg"
              alt="Dr. Samama Ahmad"
              className="w-full h-full object-cover"
              fallbackLabel="ABOUT · PORTRAIT"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 mt-5">
            <div className="glass-card shine-hover rounded-2xl p-5">
              <div className="text-3xl font-display font-extrabold stat-number">14<span style={{WebkitTextFillColor:'#06b6d4',color:'#06b6d4'}}>+</span></div>
              <div className="text-xs uppercase tracking-[0.14em] mt-1 font-semibold text-navy-600">Years in practice</div>
            </div>
            <div className="glass-card shine-hover rounded-2xl p-5">
              <div className="text-3xl font-display font-extrabold text-teal-700">8</div>
              <div className="text-xs uppercase tracking-[0.14em] mt-1 font-semibold text-teal-700">Published papers</div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 reveal reveal-right reveal-d1">
          <Eyebrow>About Dr. Samama</Eyebrow>
          <h1 className="mt-5 font-display font-extrabold tracking-tight text-navy-950 text-4xl lg:text-6xl leading-[1.05]">
            A surgeon's hands.<br /> A coach's mindset.
          </h1>
          <div className="mt-7 space-y-5 text-navy-700 leading-relaxed text-[17px]">
            <p>
              Dr. Samama Ahmad is a consultant orthopedic and joint replacement surgeon with over <span className="font-semibold text-navy-900">14 years</span> of experience treating conditions of the knee, hip, shoulder, and spine. His practice combines advanced surgical technique with conservative, evidence-based rehab to help patients return to the activities they love.
            </p>
            <p>
              Trained across Pakistan and the United Kingdom, Dr. Ahmad specializes in <span className="font-semibold text-navy-900">arthroscopic sports surgery</span>, <span className="font-semibold text-navy-900">primary & revision joint replacement</span>, and <span className="font-semibold text-navy-900">complex fracture care</span>. He's served athletes, professionals, and seniors alike — with the same focus on a clear plan and measurable recovery.
            </p>
            <p>
              Outside the OR, he's an active educator, contributing to surgical training programs and publishing in peer-reviewed orthopedic journals on minimally invasive techniques.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => setPage('services')} className="btn-primary">View Services <Icon.Arrow className="w-4 h-4" /></button>
            <button onClick={() => setPage('contact')} className="btn-ghost">Book Consultation</button>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mt-28 max-w-7xl mx-auto px-5 lg:px-8">
        <div className="reveal max-w-2xl mb-12">
          <Eyebrow>Education & Career</Eyebrow>
          <h2 className="mt-4 font-display font-extrabold text-4xl lg:text-5xl tracking-tight text-navy-950">The path here.</h2>
          <p className="mt-3 text-navy-600 leading-relaxed">Fifteen years of training, fellowship, and practice — from medical school to robotic-assisted joint reconstruction.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {timeline.map((t, i) => {
            const even = i % 2 === 0;
            return (
              <div key={i} className={`reveal reveal-d${(i%3)+1} glass-card rounded-3xl p-7 relative overflow-hidden`}>
                <div className={`absolute top-0 left-0 right-0 h-[2px] ${even ? 'bg-gradient-to-r from-teal-400 to-cyan-300' : 'bg-gradient-to-r from-purple-400 to-teal-400'}`} />
                <div className={`absolute -bottom-4 -right-3 font-display font-extrabold leading-none select-none pointer-events-none`} style={{fontSize:'7rem', opacity:0.06, color: even ? '#06b6d4' : '#a855f7'}}>{t.year}</div>
                <span className={`inline-flex px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.14em] ${even ? 'bg-teal-500/15 text-teal-300 border border-teal-500/20' : 'bg-purple-500/15 text-purple-300 border border-purple-500/20'}`}>{t.year}</span>
                <h3 className="mt-4 font-display font-bold text-lg text-navy-950 leading-snug">{t.title}</h3>
                <div className="text-[11px] font-semibold text-navy-500 mt-1.5 uppercase tracking-[0.12em]">{t.place}</div>
                <p className="mt-3 text-navy-700 text-sm leading-relaxed">{t.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Certifications */}
      <section className="mt-28 max-w-7xl mx-auto px-5 lg:px-8">
        <div className="reveal max-w-2xl mb-10">
          <Eyebrow>Certifications & Memberships</Eyebrow>
          <h2 className="mt-4 font-display font-extrabold text-4xl lg:text-5xl tracking-tight text-navy-950">Credentials.</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {memberships.map((m, i) => (
            <div key={m} className={`reveal reveal-d${(i%5)+1} glass-card shine-hover flex items-center gap-4 rounded-2xl p-5`}>
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 grid place-items-center"><Icon.Award className="w-6 h-6" /></div>
              <div>
                <div className="font-display font-bold text-navy-900 leading-tight">{m}</div>
                <div className="text-xs uppercase tracking-[0.14em] mt-1 font-semibold text-navy-500">Active member</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* =====================================================
   SERVICES
   ===================================================== */
function ServicesPage({ setPage }) {
  const ref = useReveal();
  const services = [
    {
      id: 'joint',
      name: 'Knee & Hip Replacement',
      tag: 'Joint Reconstruction',
      I: Icon.Knee,
      img: 'https://www.zynovashalbyhospital.com/wp-content/uploads/2026/03/robotic-knee-replacement-surgery-robotic-joint-replacement-zynova-hospital.jpg',
      summary: 'Modern knee and hip replacement using rapid-recovery protocols and, where indicated, robotic-assisted precision. Designed to get you walking the same day.',
      points: ['Severe osteoarthritis', 'Avascular necrosis of hip', 'Post-traumatic joint damage', 'Failed previous replacement (revision)', 'Rheumatoid joint disease'],
    },
    {
      id: 'arthro',
      name: 'Arthroscopic Surgery',
      tag: 'Sports Injuries',
      I: Icon.Activity,
      img: 'https://www.drgokhanpolat.com/upload/kalc-a-artroskopisi-minimal-i-nvaziv-yo-ntem-ve-avantajlari.webp',
      summary: 'Keyhole surgical repair of the knee and shoulder for athletes and active adults. Minimally invasive, faster recovery, smaller scars.',
      points: ['ACL & meniscus tears', 'Rotator cuff injuries', 'Shoulder dislocation / labral tears', 'Cartilage injuries', 'Tennis elbow & golfer\'s elbow'],
    },
    {
      id: 'trauma',
      name: 'Fracture & Trauma Care',
      tag: 'Emergency & Recovery',
      I: Icon.Bone,
      img: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1200&q=80&auto=format&fit=crop',
      summary: 'Comprehensive management of fractures from simple closed injuries to complex polytrauma — with a clear, staged plan for return to function.',
      points: ['Open & closed fractures', 'Pelvic & acetabular trauma', 'Non-union & malunion correction', 'Pediatric fractures', 'Post-fracture rehabilitation'],
    },
    {
      id: 'spine',
      name: 'Spine Care & Management',
      tag: 'Back & Neck',
      I: Icon.Spine,
      img: 'https://www.curacehealthcare.com/wp-content/uploads/2024/12/9-SPINE-SURGERY.jpg',
      summary: 'Conservative-first spine care for back and neck pain, with targeted surgical options when imaging and symptoms agree.',
      points: ['Slipped / herniated discs', 'Sciatica & lumbar radiculopathy', 'Cervical spondylosis', 'Spinal stenosis', 'Degenerative disc disease'],
    },
  ];
  const [active, setActive] = useStateP(services[0].id);
  const current = services.find((s) => s.id === active);

  return (
    <div ref={ref} className="page-fade pt-24 md:pt-36 lg:pt-44 pb-20">
      <section className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="reveal max-w-3xl">
          <Eyebrow>Services & Specialties</Eyebrow>
          <h1 className="mt-5 font-display font-extrabold tracking-tight text-navy-950 text-4xl lg:text-6xl leading-[1.05]">
            Treatment areas, in depth.
          </h1>
          <p className="mt-5 text-navy-700 text-lg leading-relaxed">
            Every condition is approached the same way: clear diagnosis, evidence-based options, and a recovery plan written around your life — not the other way around.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="mt-14 max-w-7xl mx-auto px-5 lg:px-8">
        <div className="reveal flex flex-wrap gap-3 mb-2">
          {services.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`group relative flex items-center gap-2.5 px-5 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 overflow-hidden ${active === s.id ? 'tab-active' : 'tab-inactive'}`}
            >
              {/* ripple glow on active */}
              {active === s.id && (
                <span className="absolute inset-0 rounded-2xl opacity-25" style={{background:'radial-gradient(circle at 30% 50%, rgba(255,255,255,.5), transparent 60%)'}} />
              )}
              <s.I className={`w-4 h-4 shrink-0 relative transition-all duration-300 ${active === s.id ? 'text-white' : 'text-teal-400/60 group-hover:text-teal-300 group-hover:scale-125'}`} />
              <span className="relative whitespace-nowrap">{s.name}</span>
              {active === s.id && <span className="relative w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse" />}
            </button>
          ))}
        </div>

        {/* Active content */}
        <div key={current.id} className="page-fade mt-10 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="text-xs uppercase tracking-[0.18em] font-semibold text-teal-700">{current.tag}</div>
            <h2 className="mt-2 font-display font-extrabold text-4xl lg:text-5xl tracking-tight text-navy-950">{current.name}</h2>
            <p className="mt-5 text-navy-700 leading-relaxed text-[17px]">{current.summary}</p>

            <div className="mt-8">
              <div className="text-xs uppercase tracking-[0.18em] font-semibold text-navy-500 mb-4">Common conditions treated</div>
              <ul className="grid sm:grid-cols-2 gap-3">
                {current.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 rounded-xl bg-navy-50 px-4 py-3.5">
                    <div className="w-6 h-6 rounded-full bg-teal-500 text-white grid place-items-center shrink-0 mt-0.5">
                      <Icon.Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-navy-800 font-medium text-[15px]">{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => setPage('contact')} className="btn-primary">
                Book Consultation <Icon.Arrow className="w-4 h-4" />
              </button>
              <button onClick={() => setPage('testimonials')} className="btn-ghost">
                See Patient Stories
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 reveal reveal-right">
            <div className="relative rounded-[1.5rem] overflow-hidden shadow-lift aspect-[4/5] bg-navy-100">
              <Img src={current.img} alt={current.name} className="w-full h-full object-cover" fallbackLabel={current.name.toUpperCase()} />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
              <div className="absolute left-5 right-5 bottom-5 text-white">
                <div className="text-[11px] uppercase tracking-[0.18em] text-teal-200 font-semibold">Average recovery</div>
                <div className="font-display font-bold text-xl mt-1">
                  {current.id === 'joint' && '6–12 weeks to daily activity'}
                  {current.id === 'arthro' && '4–8 weeks to sport-specific drills'}
                  {current.id === 'trauma' && 'Staged plan, weekly milestones'}
                  {current.id === 'spine' && 'Conservative care first, 8–10 weeks'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mt-28 max-w-7xl mx-auto px-5 lg:px-8">
        <div className="reveal max-w-2xl mb-12">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-4 font-display font-extrabold text-4xl lg:text-5xl tracking-tight text-navy-950">Your care, step by step.</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { n: '01', title: 'Consultation', body: 'A focused conversation about symptoms, history, and goals — followed by physical examination.' },
            { n: '02', title: 'Diagnosis',    body: 'Targeted imaging (X-ray, MRI, CT) and lab work to confirm what\'s actually going on.' },
            { n: '03', title: 'Treatment plan', body: 'Surgical and non-surgical options laid out clearly, with a written plan you can take home.' },
            { n: '04', title: 'Recovery',     body: 'Physio-led rehab with measurable milestones, and follow-up at 2, 6, and 12 weeks.' },
          ].map((s, i) => (
            <div key={s.n} className={`reveal reveal-d${i+1} glass-card shine-hover rounded-2xl p-7`}>
              <div className="font-display font-extrabold text-teal-500 text-3xl tabular">{s.n}</div>
              <h3 className="font-display font-bold text-xl mt-3 text-navy-900">{s.title}</h3>
              <p className="text-sm text-navy-600 mt-2 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* =====================================================
   TESTIMONIALS
   ===================================================== */
function TestimonialsPage({ setPage }) {
  const ref = useReveal();
  const stories = [
    {
      name: 'Aamir Khan',
      meta: '52 · Total Knee Replacement',
      img: 'https://images.unsplash.com/photo-1542178243-bc20204b769f?w=600&q=80&auto=format&fit=crop&crop=faces',
      quote: 'I couldn\'t climb stairs without pain for two years. Six weeks after surgery I walked my daughter down the aisle. The plan Dr. Ahmad gave me was clear from day one.',
      stat: 'Day 1 walking · Week 6 stairs',
    },
    {
      name: 'Sara M.',
      meta: '24 · ACL Reconstruction',
      img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80&auto=format&fit=crop&crop=faces',
      quote: 'Tore my ACL playing football. Dr. Ahmad mapped out a return-to-play plan with weekly targets. I was back on the pitch in five months — stronger than before.',
      stat: '5-month return-to-sport',
    },
    {
      name: 'Imran S.',
      meta: '67 · Bilateral Hip Replacement',
      img: 'https://images.unsplash.com/photo-1559548331-f9cb98280344?w=600&q=80&auto=format&fit=crop&crop=faces',
      quote: 'Both hips, four months apart. I was traveling again within ten weeks of the second. Honest about risks, honest about expectations.',
      stat: 'Both hips · 10-week recovery',
    },
    {
      name: 'Hina R.',
      meta: '38 · Rotator Cuff Repair',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80&auto=format&fit=crop&crop=faces',
      quote: 'I\'d seen three surgeons. Dr. Ahmad was the one who actually listened. Arthroscopic repair, back to swimming in three months.',
      stat: '3-month return to swim',
    },
    {
      name: 'Bilal A.',
      meta: '45 · Complex Tibial Fracture',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80&auto=format&fit=crop&crop=faces',
      quote: 'Motorcycle accident. Three surgeries, complicated. The team was meticulous — and the rehab plan kept me sane through a hard recovery.',
      stat: 'Full weight-bearing · Month 5',
    },
    {
      name: 'Nadia I.',
      meta: '34 · Lumbar Disc Surgery',
      img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80&auto=format&fit=crop&crop=faces',
      quote: 'Six months of sciatica down my left leg. Conservative care didn\'t hold — micro-discectomy did. Walked out the next morning.',
      stat: 'Discharged · Day 1',
    },
  ];

  // Carousel state
  const [idx, setIdx] = useStateP(0);
  const total = stories.length;
  const go = (n) => setIdx((idx + n + total) % total);
  useEffectP(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % total), 7000);
    return () => clearInterval(t);
  }, [total]);
  const current = stories[idx];

  const journey = [
    { phase: 'Before',     title: 'Pain & limitation',      body: 'Loss of function, ongoing pain, and the frustration of options that didn\'t work.', tone: 'rose' },
    { phase: 'Procedure',  title: 'Precision intervention', body: 'Minimally invasive technique where possible, with a focused surgical plan.',           tone: 'navy' },
    { phase: 'After',      title: 'Movement restored',      body: 'Structured rehab with measurable milestones — and a return to the activities that matter.', tone: 'teal' },
  ];

  return (
    <div ref={ref} className="page-fade pt-24 md:pt-36 lg:pt-44 pb-20">
      <section className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="reveal max-w-3xl">
          <Eyebrow>Patient Stories</Eyebrow>
          <h1 className="mt-5 font-display font-extrabold tracking-tight text-navy-950 text-4xl lg:text-6xl leading-[1.05]">
            Real outcomes.<br /> Real people.
          </h1>
          <p className="mt-5 text-navy-700 text-lg leading-relaxed">
            Names changed, results genuine. Every story below started with the same question: <span className="font-semibold text-navy-900">"will I move freely again?"</span>
          </p>
        </div>
      </section>

      {/* Carousel */}
      <section className="mt-14 max-w-7xl mx-auto px-5 lg:px-8">
        <div className="reveal relative rounded-3xl overflow-hidden bg-navy-950 text-white shadow-lift">
          {/* Dynamic background glow per slide */}
          {[
            'rgba(6,182,212,.35)',
            'rgba(168,85,247,.30)',
            'rgba(245,158,11,.25)',
            'rgba(236,72,153,.25)',
            'rgba(59,130,246,.30)',
            'rgba(16,185,129,.30)',
          ].map((c, i) => (
            <div key={i} className={`absolute inset-0 transition-opacity duration-700 ${i === idx ? 'opacity-100' : 'opacity-0'}`}
              style={{ background: `radial-gradient(ellipse at 50% -10%, ${c}, transparent 60%)` }} />
          ))}

          <div className="relative px-6 md:px-14 lg:px-20 py-16 max-w-3xl mx-auto text-center">
            <Icon.Quote className="w-10 h-10 text-teal-400/60 mx-auto" />

            <div key={idx} className="page-fade">
              <p className="mt-8 font-display text-xl md:text-2xl lg:text-3xl leading-[1.4] text-white">
                "{current.quote}"
              </p>

              <div className="mt-10 flex items-center justify-center gap-4">
                <img src={current.img} alt={current.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-teal-400/40 shrink-0"
                  onError={(e) => { e.target.style.display='none'; }}
                />
                <div className="text-left">
                  <div className="font-display font-bold text-lg">{current.name}</div>
                  <div className="text-sm text-navy-300">{current.meta}</div>
                </div>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/15 border border-teal-500/25 text-teal-300 text-xs font-bold uppercase tracking-[0.16em]">
                <Icon.Check className="w-3.5 h-3.5" />{current.stat}
              </div>
            </div>

            <div className="mt-12 flex items-center justify-center gap-4">
              <button onClick={() => go(-1)} className="w-11 h-11 rounded-full border border-white/20 hover:border-teal-300 hover:text-teal-300 grid place-items-center transition">
                <Icon.ArrowLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2">
                {stories.map((_, i) => (
                  <button key={i} onClick={() => setIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-10 bg-teal-400' : 'w-4 bg-white/25 hover:bg-white/50'}`}
                  />
                ))}
              </div>
              <button onClick={() => go(1)} className="w-11 h-11 rounded-full border border-white/20 hover:border-teal-300 hover:text-teal-300 grid place-items-center transition">
                <Icon.Arrow className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 text-sm text-navy-400 tabular-nums">
              <span className="text-white font-bold">{String(idx+1).padStart(2,'0')}</span> / {String(total).padStart(2,'0')}
            </div>
          </div>
        </div>
      </section>

      {/* Recovery Journey */}
      <section className="mt-24 max-w-7xl mx-auto px-5 lg:px-8">
        <div className="reveal max-w-2xl mb-12">
          <Eyebrow>The Recovery Journey</Eyebrow>
          <h2 className="mt-4 font-display font-extrabold text-4xl lg:text-5xl tracking-tight text-navy-950">From limitation to motion.</h2>
        </div>
        <div className="grid lg:grid-cols-3 gap-5">
          {journey.map((j, i) => {
            const tone = j.tone === 'rose'
              ? { accentTop: 'bg-rose-400', pill: 'bg-rose-500/15 text-rose-300 border border-rose-500/20', bar: 'bg-rose-400' }
              : j.tone === 'navy'
              ? { accentTop: 'bg-blue-400',  pill: 'bg-blue-500/15 text-blue-300 border border-blue-500/20',   bar: 'bg-blue-400' }
              : { accentTop: 'bg-teal-400', pill: 'bg-teal-500/15 text-teal-300 border border-teal-500/20', bar: 'bg-teal-400' };
            return (
              <div key={j.phase} className={`reveal reveal-d${i+1} rounded-3xl glass-card p-8 relative overflow-hidden`}>
                <div className={`absolute top-0 left-0 right-0 h-1 ${tone.accentTop}`} />
                <div className={`inline-flex px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.18em] font-bold ${tone.pill}`}>{j.phase}</div>
                <h3 className="font-display font-extrabold text-2xl mt-5 text-navy-950">{j.title}</h3>
                <p className="mt-3 text-navy-700 leading-relaxed">{j.body}</p>
                <div className="mt-8 grid grid-cols-3 gap-2">
                  {[0,1,2].map((b) => (
                    <div key={b} className={`h-2 rounded-full ${b <= i ? tone.bar : 'bg-white/10'}`} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Masonry of cases */}
      <section className="mt-24 max-w-7xl mx-auto px-5 lg:px-8">
        <div className="reveal max-w-2xl mb-12">
          <Eyebrow>More cases</Eyebrow>
          <h2 className="mt-4 font-display font-extrabold text-4xl lg:text-5xl tracking-tight text-navy-950">A wider view.</h2>
        </div>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-5">
          {stories.map((s, i) => (
            <div key={s.name} className={`reveal reveal-d${(i%5)+1} glass-card shine-hover break-inside-avoid mb-5 rounded-2xl p-7`}>
              <div className="flex items-center gap-3">
                <img src={s.img} alt={s.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-teal-400/30" />
                <div>
                  <div className="font-display font-bold text-navy-900">{s.name}</div>
                  <div className="text-xs uppercase tracking-[0.14em] font-semibold text-navy-500">{s.meta}</div>
                </div>
              </div>
              <p className="mt-4 text-navy-700 leading-relaxed text-[15px]">"{s.quote}"</p>
              <div className="mt-5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/15 text-teal-300 border border-teal-500/20 text-[11px] font-bold uppercase tracking-[0.14em]">
                <Icon.Check className="w-3 h-3" />{s.stat}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { HomePage, AboutPage, ServicesPage, TestimonialsPage });
