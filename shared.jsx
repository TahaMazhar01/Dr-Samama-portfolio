/* global React */
const { useEffect, useRef, useState, useMemo } = React;

/* ----------------------- Hooks ----------------------- */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    el.querySelectorAll('.reveal').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}

function useCountUp(target, { duration = 1600, start = false } = {}) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return val;
}

/* ----------------------- Icons ----------------------- */
const Icon = {
  Menu: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
  Close: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  Arrow: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  ),
  ArrowLeft: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M19 12H5M11 19l-7-7 7-7" />
    </svg>
  ),
  Phone: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7a2 2 0 0 1 1.72 2z" />
    </svg>
  ),
  Mail: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  Pin: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Clock: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  Check: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
  Star: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 2l2.9 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.5 21.7l1.8-7.3L1.6 9.5l7.5-.6L12 2z" />
    </svg>
  ),
  Knee: (p) => (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M18 6c0 6 4 8 4 14s-4 8-4 14 4 8 4 8" />
      <circle cx="22" cy="24" r="6" />
      <path d="M30 10c-2 4-2 6 0 10s2 6 0 10" />
    </svg>
  ),
  Activity: (p) => (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M4 24h8l4-12 8 24 4-12 4 6h12" />
    </svg>
  ),
  Bone: (p) => (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 12c-3 0-5 2-5 5s2 4 4 6c-2 2-4 3-4 6s2 5 5 5c0 3 2 5 5 5s4-2 6-4c2 2 3 4 6 4s5-2 5-5c3 0 5-2 5-5s-2-4-4-6c2-2 4-3 4-6s-2-5-5-5c0-3-2-5-5-5s-4 2-6 4c-2-2-3-4-6-4s-5 2-5 5z" />
    </svg>
  ),
  Spine: (p) => (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M24 6v36" />
      <path d="M18 10h12M16 16h16M16 22h16M16 28h16M18 34h12M20 40h8" />
    </svg>
  ),
  Shield: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  Heart: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M20.84 4.6a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.07a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.79 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  Award: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="9" r="6" />
      <path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5" />
    </svg>
  ),
  Quote: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a3 3 0 0 1-3 3v2a5 5 0 0 0 5-5V9a2 2 0 0 0 0-2zm12 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a3 3 0 0 1-3 3v2a5 5 0 0 0 5-5V9a2 2 0 0 0 0-2z" />
    </svg>
  ),
  Twitter: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M22 5.8c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1A4.1 4.1 0 0 0 12 9.1c0 .3 0 .6.1.9-3.4-.2-6.4-1.8-8.4-4.3-.4.6-.6 1.3-.6 2.1 0 1.4.7 2.7 1.8 3.4-.7 0-1.3-.2-1.8-.5v.1c0 2 1.4 3.7 3.3 4-.3.1-.7.2-1.1.2-.3 0-.5 0-.8-.1.5 1.6 2 2.8 3.8 2.9A8.2 8.2 0 0 1 2 19.5 11.6 11.6 0 0 0 8.3 21c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2z" /></svg>
  ),
  Linkedin: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.3 18.3H5.7V9.7h2.6v8.6zM7 8.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm11.3 9.8h-2.6v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3H10V9.7h2.5v1.2c.4-.7 1.2-1.4 2.5-1.4 2.7 0 3.2 1.8 3.2 4.1v4.7z" /></svg>
  ),
  Instagram: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
  ),
  YouTube: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31.4 31.4 0 0 0 .5 12c0 1.6.2 3.2.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.3-1.6.5-3.2.5-4.8 0-1.6-.2-3.2-.5-4.8zM9.8 15.4V8.6l5.9 3.4-5.9 3.4z" /></svg>
  ),
};

/* ----------------------- Logo / Monogram ----------------------- */
function Logo({ compact = false }) {
  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      {/* Badge + motion layers */}
      <div className="relative shrink-0 w-11 h-[49px]">
        {/* Pulsing ambient glow */}
        <div className="logo-glow-halo absolute inset-[-6px] rounded-full pointer-events-none"
          style={{background:'radial-gradient(circle, rgba(6,182,212,.28) 0%, transparent 70%)'}} />

        <svg viewBox="0 0 48 54" fill="none" className="absolute inset-0 w-full h-full transition-all duration-500 group-hover:scale-110"
          style={{filter:'drop-shadow(0 2px 14px rgba(6,182,212,.55)) drop-shadow(0 0 6px rgba(168,85,247,.3))'}}>

          {/* Outer spinning dashed ring */}
          <circle cx="24" cy="27" r="25" stroke="url(#logo-ring-g)" strokeWidth="1"
            strokeDasharray="5 3.5" fill="none" className="logo-ring-spin" />

          {/* Inner counter-spinning dotted ring */}
          <circle cx="24" cy="27" r="21" stroke="rgba(168,85,247,.35)" strokeWidth="0.8"
            strokeDasharray="2 5" fill="none" className="logo-ring-spin-rev" />

          {/* Outer hex glow */}
          <path d="M24 1L45 13V41L24 53L3 41V13L24 1Z"
            fill="none" stroke="rgba(6,182,212,0.40)" strokeWidth="1" />

          {/* Main hex fill */}
          <path d="M24 4L43 14.5V37.5L24 50L5 37.5V14.5L24 4Z" fill="url(#logo-hg)" />

          {/* Inner shimmer ring */}
          <path d="M24 4L43 14.5V37.5L24 50L5 37.5V14.5L24 4Z"
            fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="0.7" />

          {/* S letterform */}
          <path d="M31 19.5C31 16.5 27.9 14 24 14C20.1 14 17 16.5 17 19.5C17 22.5 20.1 24.2 24 25C27.9 25.8 31 27.5 31 30.5C31 33.5 27.9 36 24 36C20.1 36 17 33.5 17 30.5"
            stroke="white" strokeWidth="2.6" strokeLinecap="round" />

          {/* Medical cross */}
          <line x1="36" y1="11" x2="36" y2="17" stroke="rgba(255,255,255,.70)" strokeWidth="1.7" strokeLinecap="round"/>
          <line x1="33" y1="14" x2="39" y2="14" stroke="rgba(255,255,255,.70)" strokeWidth="1.7" strokeLinecap="round"/>

          {/* Orbiting accent dot */}
          <circle r="2" fill="#06b6d4" className="logo-ring-spin"
            style={{transformBox:'fill-box',transformOrigin:'24px 27px'}}
            cx="24" cy="2" />

          <defs>
            <linearGradient id="logo-hg" x1="3" y1="1" x2="45" y2="53" gradientUnits="userSpaceOnUse">
              <stop offset="0%"   stopColor="#0c1e4a"/>
              <stop offset="55%"  stopColor="#0a3560"/>
              <stop offset="100%" stopColor="#06b6d4"/>
            </linearGradient>
            <linearGradient id="logo-ring-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%"  stopColor="#06b6d4"/>
              <stop offset="100%" stopColor="#a855f7"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      {!compact && (
        <div className="leading-tight">
          <div className="font-display font-extrabold text-[15px] tracking-tight text-navy-900 transition-all duration-300 group-hover:text-white">
            Dr. Samama Ahmad
          </div>
          <div className="flex items-center gap-1.5 mt-[3px]">
            <span className="w-4 h-[1.5px] rounded-full transition-all duration-300 group-hover:w-6"
              style={{background:'linear-gradient(90deg,#06b6d4,#a855f7)'}}/>
            <div className="text-[10px] uppercase tracking-[0.22em] text-teal-400 font-bold">
              Orthopedic Surgeon
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ----------------------- Header ----------------------- */
function Header({ page, setPage, navItems }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const canvasRef = useRef(null);
  const spotRef   = useRef(null);

  /* scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Three.js particle field */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !window.THREE) return;
    const T = window.THREE;

    const W = window.innerWidth;
    const H = W < 768 ? 72 : W < 1024 ? 96 : 120;

    const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(W, H);
    renderer.setClearColor(0x000000, 0);

    const scene  = new T.Scene();
    const camera = new T.PerspectiveCamera(60, W / H, 0.1, 100);
    camera.position.z = 3.5;

    /* particles */
    const COUNT = 280;
    const geo   = new T.BufferGeometry();
    const pos   = new Float32Array(COUNT * 3);
    const col   = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      pos[i*3]   = (Math.random() - 0.5) * 18;
      pos[i*3+1] = (Math.random() - 0.5) * 3;
      pos[i*3+2] = (Math.random() - 0.5) * 2;
      const isTeal = Math.random() > 0.45;
      col[i*3]   = isTeal ? 0.02 : 0.12;
      col[i*3+1] = isTeal ? 0.71 : 0.32;
      col[i*3+2] = isTeal ? 0.83 : 0.62;
    }

    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('color',    new T.BufferAttribute(col, 3));

    const mat    = new T.PointsMaterial({ size: 0.04, vertexColors: true, transparent: true, opacity: 0.65 });
    const points = new T.Points(geo, mat);
    scene.add(points);

    let mx = 0, rafId;

    function tick() {
      rafId = requestAnimationFrame(tick);
      points.rotation.y += 0.0009;
      camera.position.x += (mx * 0.7 - camera.position.x) * 0.035;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    }
    tick();

    const onMouse = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 2; };
    window.addEventListener('mousemove', onMouse, { passive: true });

    const onResize = () => {
      const nW = window.innerWidth;
      renderer.setSize(nW, H);
      camera.aspect = nW / H;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      geo.dispose();
      mat.dispose();
    };
  }, []);

  /* spotlight cursor */
  const onNavMove = (e) => {
    const spot = spotRef.current;
    if (!spot) return;
    const r = e.currentTarget.getBoundingClientRect();
    spot.style.left    = (e.clientX - r.left) + 'px';
    spot.style.top     = (e.clientY - r.top)  + 'px';
    spot.style.opacity = '1';
  };
  const onNavLeave = () => { if (spotRef.current) spotRef.current.style.opacity = '0'; };

  const go = (id) => { setPage(id); setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? 'glass border-b border-navy-100/70' : 'bg-transparent'}`}>

      {/* ── Three.js particle canvas ── */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          pointerEvents: 'none', zIndex: 0,
          opacity: scrolled ? 0.9 : 0.35,
          transition: 'opacity 0.6s ease',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 h-[72px] md:h-[96px] lg:h-[120px] flex items-center justify-between" style={{zIndex:1}}>
        <button onClick={() => go('home')} className="focus:outline-none relative z-10">
          <Logo />
        </button>

        {/* ── Desktop nav with spotlight ── */}
        <nav
          className="hidden lg:flex items-center gap-8 relative"
          onMouseMove={onNavMove}
          onMouseLeave={onNavLeave}
        >
          {/* spotlight glow div */}
          <div
            ref={spotRef}
            style={{
              position: 'absolute',
              width: 110, height: 110,
              background: 'radial-gradient(circle, rgba(6,182,212,0.28) 0%, transparent 70%)',
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              filter: 'blur(16px)',
              opacity: 0,
              transition: 'opacity 0.3s ease',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />
          {navItems.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className={`nav-link relative z-10 ${page === n.id ? 'active' : ''}`}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 relative z-10">
          <a href="tel:+922135000000" className="text-sm font-semibold text-navy-700 hover:text-teal-600 transition">
            +92 213 500 0000
          </a>
          <button onClick={() => go('contact')} className="btn-primary text-sm">
            Book Appointment <Icon.Arrow className="w-4 h-4" />
          </button>
        </div>

        <button onClick={() => setOpen((o) => !o)} className="lg:hidden w-10 h-10 grid place-items-center rounded-lg text-navy-900 relative z-10">
          {open ? <Icon.Close className="w-6 h-6" /> : <Icon.Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* ── Mobile dropdown ── */}
      <div className={`lg:hidden glass border-t border-navy-100 overflow-hidden transition-[max-height,opacity] duration-500 ${open ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'}`}
           style={{position:'relative',zIndex:1}}>
        <div className="px-5 py-4 flex flex-col gap-1">
          {navItems.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className={`text-left px-3 py-3 rounded-lg font-semibold ${page === n.id ? 'bg-teal-500/20 text-teal-300' : 'text-white/80 hover:bg-white/08 hover:text-white'}`}
            >
              {n.label}
            </button>
          ))}
          <button onClick={() => go('contact')} className="btn-primary mt-2 justify-center">
            Book Appointment <Icon.Arrow className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}

/* ----------------------- Footer ----------------------- */
function Footer({ setPage, navItems }) {
  const go = (id) => { setPage(id); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  return (
    <footer className="bg-navy-950 text-navy-100 mt-20">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 48 54" fill="none" className="w-10 h-[45px] shrink-0" style={{filter:'drop-shadow(0 2px 8px rgba(6,182,212,.4))'}}>
              <path d="M24 4L43 14.5V37.5L24 50L5 37.5V14.5L24 4Z" fill="url(#hgf)"/>
              <path d="M31 19.5C31 16.5 27.9 14 24 14C20.1 14 17 16.5 17 19.5C17 22.5 20.1 24.2 24 25C27.9 25.8 31 27.5 31 30.5C31 33.5 27.9 36 24 36C20.1 36 17 33.5 17 30.5"
                stroke="white" strokeWidth="2.6" strokeLinecap="round"/>
              <line x1="36" y1="11" x2="36" y2="17" stroke="rgba(255,255,255,.6)" strokeWidth="1.7" strokeLinecap="round"/>
              <line x1="33" y1="14" x2="39" y2="14" stroke="rgba(255,255,255,.6)" strokeWidth="1.7" strokeLinecap="round"/>
              <defs>
                <linearGradient id="hgf" x1="3" y1="1" x2="45" y2="53" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0c1e4a"/>
                  <stop offset="55%" stopColor="#0a3560"/>
                  <stop offset="100%" stopColor="#06b6d4"/>
                </linearGradient>
              </defs>
            </svg>
            <div>
              <div className="font-display font-bold text-white text-lg">Dr. Samama Ahmad</div>
              <div className="text-xs uppercase tracking-[0.18em] text-teal-300/80 font-semibold">Orthopedic Surgeon · MBBS, FCPS</div>
            </div>
          </div>
          <p className="mt-5 text-navy-300 leading-relaxed max-w-md">
            Restoring mobility with precision joint, sports & trauma care. Modern surgical techniques, evidence-based recovery — focused on the outcome that gets you back to your life.
          </p>
          <div className="flex items-center gap-3 mt-6">
            {[Icon.Twitter, Icon.Linkedin, Icon.Instagram, Icon.YouTube].map((I, i) => (
              <a key={i} href="#" aria-label="social"
                 className="w-10 h-10 rounded-full grid place-items-center bg-navy-900 hover:bg-teal-500 transition text-navy-200 hover:text-white">
                <I className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="text-xs uppercase tracking-[0.16em] text-teal-300/80 font-semibold mb-4">Navigate</div>
          <ul className="space-y-2.5">
            {navItems.map((n) => (
              <li key={n.id}>
                <button onClick={() => go(n.id)} className="text-navy-200 hover:text-white transition text-sm">
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <div className="text-xs uppercase tracking-[0.16em] text-teal-300/80 font-semibold mb-4">Specialty</div>
          <ul className="space-y-2.5 text-sm text-navy-200">
            <li>Joint Replacement</li>
            <li>Sports Medicine</li>
            <li>Fracture & Trauma</li>
            <li>Spine Care</li>
            <li>Arthroscopy</li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <div className="text-xs uppercase tracking-[0.16em] text-teal-300/80 font-semibold mb-4">Get in touch</div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3"><Icon.Pin className="w-4 h-4 mt-0.5 text-teal-300" /><span className="text-navy-200">CMH Lahore</span></li>
            <li className="flex items-start gap-3"><Icon.Phone className="w-4 h-4 mt-0.5 text-teal-300" /><span className="text-navy-200">+92 213 500 0000</span></li>
            <li className="flex items-start gap-3"><Icon.Mail className="w-4 h-4 mt-0.5 text-teal-300" /><span className="text-navy-200">care@drsamama.com</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-800/70">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-6 flex flex-col md:flex-row gap-3 items-start md:items-center justify-between text-xs text-navy-400">
          <div>© 2026 Dr. Samama Ahmad. All rights reserved.</div>
          <div className="md:max-w-2xl leading-relaxed">
            <span className="text-navy-300 font-semibold">Medical Disclaimer:</span> Content is for informational purposes only and not a substitute for professional medical advice, diagnosis, or treatment. Always seek qualified medical care.
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ----------------------- Section header ----------------------- */
function Eyebrow({ children, light = false }) {
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] uppercase tracking-[0.18em] font-semibold
      ${light ? 'bg-white/10 text-teal-300' : 'bg-teal-500/15 text-teal-300 border border-teal-500/25'}`}>
      <span className="relative inline-block w-1.5 h-1.5 rounded-full text-teal-500 pulse-ring bg-teal-500" />
      {children}
    </div>
  );
}

/* ----------------------- Image w/ fallback + parallax ----------------------- */
function Img({ src, alt, className = '', fallbackLabel = 'medical image', parallax = 0.14 }) {
  const [err, setErr] = useState(false);
  useEffect(() => { ensureParallax(); requestParallaxUpdate(); });
  return err ? (
    <div className={`img-fallback grid place-items-center ${className}`}>
      <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-navy-700/70">{fallbackLabel}</div>
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onLoad={requestParallaxUpdate}
      onError={() => setErr(true)}
      data-parallax={parallax || undefined}
    />
  );
}

/* ----------------------- Parallax engine ----------------------- */
let __parallaxInit = false;
let __parallaxTicking = false;
function __updateParallax() {
  const vh = window.innerHeight;
  const nodes = document.querySelectorAll('img[data-parallax]');
  nodes.forEach((img) => {
    const speed = parseFloat(img.dataset.parallax);
    if (!speed) return;
    const rect = img.getBoundingClientRect();
    if (rect.bottom < -300 || rect.top > vh + 300) return;
    const center = rect.top + rect.height / 2;
    const offset = (center - vh / 2) * speed;
    img.style.transform = `scale(1.2) translate3d(0, ${(-offset).toFixed(2)}px, 0)`;
  });
  __parallaxTicking = false;
}
function requestParallaxUpdate() {
  if (__parallaxTicking) return;
  __parallaxTicking = true;
  requestAnimationFrame(__updateParallax);
}
function ensureParallax() {
  if (__parallaxInit) return;
  __parallaxInit = true;
  window.addEventListener('scroll', requestParallaxUpdate, { passive: true });
  window.addEventListener('resize', requestParallaxUpdate);
  requestParallaxUpdate();
}
window.__requestParallaxUpdate = requestParallaxUpdate;

Object.assign(window, { useReveal, useCountUp, Icon, Logo, Header, Footer, Eyebrow, Img, requestParallaxUpdate, ensureParallax });
