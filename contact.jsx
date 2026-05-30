/* global React, useReveal, Icon, Eyebrow, Img */
const { useState: useStateC, useEffect: useEffectC, useRef: useRefC } = React;

function ContactPage() {
  const ref = useReveal();
  const [form, setForm] = useStateC({ name: '', email: '', phone: '', date: '', service: 'Joint Replacement', message: '' });
  const [errors, setErrors] = useStateC({});
  const [submitted, setSubmitted] = useStateC(false);
  const [touched, setTouched] = useStateC({});

  const validate = (f) => {
    const e = {};
    if (!f.name.trim()) e.name = 'Please enter your full name.';
    if (!f.email.trim()) e.email = 'Email required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Enter a valid email.';
    if (!f.phone.trim()) e.phone = 'Phone required.';
    else if (f.phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a valid phone number.';
    if (!f.date) e.date = 'Pick a preferred date.';
    if (!f.message.trim() || f.message.trim().length < 10) e.message = 'A short note helps (10+ characters).';
    return e;
  };

  const onChange = (k, v) => {
    const next = { ...form, [k]: v };
    setForm(next);
    if (touched[k]) setErrors(validate(next));
  };
  const onBlur = (k) => {
    setTouched({ ...touched, [k]: true });
    setErrors(validate(form));
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate(form);
    setErrors(e);
    setTouched({ name: true, email: true, phone: true, date: true, message: true });
    if (Object.keys(e).length === 0) {
      setSubmitted(true);
    }
  };

  const services = ['Joint Replacement', 'Arthroscopic / Sports', 'Fracture & Trauma', 'Spine Care', 'Second Opinion', 'Other'];

  const today = new Date().toISOString().slice(0,10);

  return (
    <div ref={ref} className="page-fade pt-24 md:pt-36 lg:pt-44 pb-20">
      <section className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="reveal max-w-3xl">
          <Eyebrow>Book an Appointment</Eyebrow>
          <h1 className="mt-5 font-display font-extrabold tracking-tight text-navy-950 text-4xl lg:text-6xl leading-[1.05]">
            Let's start with a conversation.
          </h1>
          <p className="mt-5 text-navy-700 text-lg leading-relaxed">
            Tell us a little about what's going on. Our team responds within one working day to confirm your slot and any imaging to bring along.
          </p>
        </div>
      </section>

      <section className="mt-12 max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-8">
        {/* Form */}
        <div className="lg:col-span-7 reveal">
          <div className="rounded-3xl glass-card p-7 lg:p-10">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="w-20 h-20 rounded-full bg-teal-50 grid place-items-center mx-auto">
                  <Icon.Check className="w-10 h-10 text-teal-600" />
                </div>
                <h3 className="mt-5 font-display font-extrabold text-3xl text-navy-950">Request received.</h3>
                <p className="mt-3 text-navy-600 max-w-md mx-auto">
                  Thank you, <span className="font-semibold text-navy-900">{form.name.split(' ')[0]}</span>. The clinic team will reach out at <span className="font-semibold text-navy-900">{form.phone}</span> within one working day to confirm your appointment on <span className="font-semibold text-navy-900">{new Date(form.date).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</span>.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name:'', email:'', phone:'', date:'', service: services[0], message:'' }); setTouched({}); setErrors({}); }}
                  className="btn-ghost mt-7">Submit another request</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="label" htmlFor="f-name">Full name</label>
                    <input id="f-name" className="field" placeholder="e.g. Ayesha Khan"
                      value={form.name} onChange={(e) => onChange('name', e.target.value)} onBlur={() => onBlur('name')} />
                    {errors.name && touched.name && <div className="text-xs text-rose-600 mt-1.5">{errors.name}</div>}
                  </div>
                  <div>
                    <label className="label" htmlFor="f-email">Email</label>
                    <input id="f-email" type="email" className="field" placeholder="you@email.com"
                      value={form.email} onChange={(e) => onChange('email', e.target.value)} onBlur={() => onBlur('email')} />
                    {errors.email && touched.email && <div className="text-xs text-rose-600 mt-1.5">{errors.email}</div>}
                  </div>
                  <div>
                    <label className="label" htmlFor="f-phone">Phone</label>
                    <input id="f-phone" className="field" placeholder="+92 300 000 0000"
                      value={form.phone} onChange={(e) => onChange('phone', e.target.value)} onBlur={() => onBlur('phone')} />
                    {errors.phone && touched.phone && <div className="text-xs text-rose-600 mt-1.5">{errors.phone}</div>}
                  </div>
                  <div>
                    <label className="label" htmlFor="f-date">Preferred date</label>
                    <input id="f-date" type="date" className="field" min={today}
                      value={form.date} onChange={(e) => onChange('date', e.target.value)} onBlur={() => onBlur('date')} />
                    {errors.date && touched.date && <div className="text-xs text-rose-600 mt-1.5">{errors.date}</div>}
                  </div>
                </div>
                <div className="mt-5">
                  <label className="label">Service of interest</label>
                  <div className="flex flex-wrap gap-2">
                    {services.map((s) => (
                      <button type="button" key={s} onClick={() => onChange('service', s)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold transition ${form.service === s ? 'bg-navy-950 text-white' : 'bg-navy-50 text-navy-700 hover:bg-navy-100'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-5">
                  <label className="label" htmlFor="f-msg">Briefly, what's going on?</label>
                  <textarea id="f-msg" rows="5" className="field"
                    placeholder="When did the pain start? What activities does it affect? Any prior imaging or surgery?"
                    value={form.message} onChange={(e) => onChange('message', e.target.value)} onBlur={() => onBlur('message')}></textarea>
                  {errors.message && touched.message && <div className="text-xs text-rose-600 mt-1.5">{errors.message}</div>}
                </div>
                <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
                  <div className="text-xs text-navy-500 max-w-sm">
                    Your details are confidential. We use them only to confirm your appointment.
                  </div>
                  <button type="submit" className="btn-primary">
                    Request Appointment <Icon.Arrow className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Info */}
        <aside className="lg:col-span-5 space-y-5 reveal reveal-right reveal-d1">
          {/* Map placeholder */}
          <div className="relative rounded-3xl overflow-hidden border border-navy-100 shadow-card aspect-[5/3] bg-navy-100">
            <MapPlaceholder />
            <div className="absolute left-5 bottom-5 glass-card rounded-2xl px-4 py-3 flex items-center gap-3 max-w-[88%]">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 grid place-items-center"><Icon.Pin className="w-5 h-5" /></div>
              <div className="leading-tight">
                <div className="text-[10px] uppercase tracking-[0.16em] font-bold text-navy-500">Clinic</div>
                <div className="text-sm font-bold text-navy-900">CMH Lahore</div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-navy-950 text-white p-7">
            <div className="text-xs uppercase tracking-[0.18em] text-teal-300/80 font-bold">Direct line</div>
            <div className="mt-2 font-display font-extrabold text-3xl">+92 213 500 0000</div>
            <div className="text-navy-300 text-sm mt-1">care@drsamama.com</div>
            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-3">
                <Icon.Clock className="w-4 h-4 mt-0.5 text-teal-300" />
                <div>
                  <div className="font-bold">Mon–Fri</div>
                  <div className="text-navy-300">10:00 – 19:00</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon.Clock className="w-4 h-4 mt-0.5 text-teal-300" />
                <div>
                  <div className="font-bold">Saturday</div>
                  <div className="text-navy-300">10:00 – 14:00</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon.Phone className="w-4 h-4 mt-0.5 text-teal-300" />
                <div>
                  <div className="font-bold">Emergency</div>
                  <div className="text-navy-300">24/7 on-call</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon.Mail className="w-4 h-4 mt-0.5 text-teal-300" />
                <div>
                  <div className="font-bold">Reply within</div>
                  <div className="text-navy-300">1 working day</div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl glass-card p-7">
            <div className="text-xs uppercase tracking-[0.18em] font-bold text-navy-500">What to bring</div>
            <ul className="mt-4 space-y-3 text-sm text-navy-700">
              {[
                'CNIC / ID and insurance card if applicable',
                'Recent X-rays, MRI, or CT images on disc or file',
                'List of current medications and allergies',
                'Notes on symptoms — when, how long, what triggers'
              ].map((t, i) => (
                <li key={i} className="flex gap-3"><Icon.Check className="w-4 h-4 mt-0.5 text-teal-600 shrink-0" /><span>{t}</span></li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}

function MapPlaceholder() {
  // Custom illustrated "map" — clean and on-brand instead of a fake screenshot
  return (
    <div className="absolute inset-0">
      <svg viewBox="0 0 600 360" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="mapbg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#eaf3fb" />
            <stop offset="100%" stopColor="#d3e2f0" />
          </linearGradient>
          <pattern id="mapgrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" stroke="rgba(11,31,58,.07)" strokeWidth="1" fill="none" />
          </pattern>
        </defs>
        <rect width="600" height="360" fill="url(#mapbg)" />
        <rect width="600" height="360" fill="url(#mapgrid)" />
        {/* roads */}
        <path d="M-20 240 Q160 200 320 230 T 640 200" stroke="white" strokeWidth="18" fill="none" strokeLinecap="round" />
        <path d="M-20 240 Q160 200 320 230 T 640 200" stroke="#cfd9e6" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M120 -20 Q140 180 220 360" stroke="white" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M120 -20 Q140 180 220 360" stroke="#cfd9e6" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M380 -20 Q440 160 520 380" stroke="white" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M380 -20 Q440 160 520 380" stroke="#cfd9e6" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* blocks */}
        <rect x="40" y="60" width="80" height="60" rx="6" fill="rgba(11,31,58,.06)" />
        <rect x="170" y="40" width="120" height="60" rx="6" fill="rgba(11,31,58,.06)" />
        <rect x="350" y="80" width="100" height="80" rx="6" fill="rgba(11,31,58,.06)" />
        <rect x="480" y="50" width="100" height="100" rx="6" fill="rgba(11,31,58,.06)" />
        <rect x="40" y="280" width="120" height="60" rx="6" fill="rgba(11,31,58,.06)" />
        <rect x="280" y="260" width="120" height="80" rx="6" fill="rgba(11,31,58,.06)" />
        <rect x="430" y="240" width="150" height="90" rx="6" fill="rgba(11,31,58,.06)" />
        {/* parks */}
        <circle cx="60" cy="200" r="28" fill="#cee9d2" />
        <circle cx="540" cy="280" r="22" fill="#cee9d2" />
        {/* pin */}
        <g transform="translate(310 170)">
          <circle r="34" fill="rgba(6,182,212,.25)" />
          <circle r="22" fill="rgba(6,182,212,.4)" />
          <g transform="translate(0 -8)">
            <path d="M0 -22 C 12 -22 18 -12 18 -4 C 18 8 0 28 0 28 C 0 28 -18 8 -18 -4 C -18 -12 -12 -22 0 -22 Z" fill="#0b1f3a" />
            <circle cy="-6" r="6" fill="#06b6d4" />
          </g>
        </g>
      </svg>
    </div>
  );
}

Object.assign(window, { ContactPage });
