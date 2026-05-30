/* global React, ReactDOM, Header, Footer, HomePage, AboutPage, ServicesPage, TestimonialsPage, ContactPage */
const { useState: useStateApp, useEffect: useEffectApp } = React;

const NAV = [
  { id: 'home',         label: 'Home' },
  { id: 'about',        label: 'About' },
  { id: 'services',     label: 'Services' },
  { id: 'testimonials', label: 'Patients' },
  { id: 'contact',      label: 'Contact' },
];

function App() {
  const [page, setPageRaw] = useStateApp(() => {
    const h = (window.location.hash || '').replace('#', '');
    return NAV.find((n) => n.id === h) ? h : 'home';
  });
  const setPage = (id) => {
    setPageRaw(id);
    try { window.history.replaceState(null, '', `#${id}`); } catch (_) {}
  };
  useEffectApp(() => {
    const onHash = () => {
      const h = (window.location.hash || '').replace('#', '');
      if (NAV.find((n) => n.id === h)) setPageRaw(h);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Recompute parallax on page change (new images mount)
  useEffectApp(() => {
    if (window.__requestParallaxUpdate) {
      requestAnimationFrame(window.__requestParallaxUpdate);
      const t = setTimeout(window.__requestParallaxUpdate, 300);
      return () => clearTimeout(t);
    }
  }, [page]);

  return (
    <div className="min-h-screen flex flex-col" data-screen-label={`Page: ${page}`}>
      <Header page={page} setPage={setPage} navItems={NAV} />
      <main className="flex-1">
        {page === 'home'         && <HomePage         setPage={setPage} />}
        {page === 'about'        && <AboutPage        setPage={setPage} />}
        {page === 'services'     && <ServicesPage     setPage={setPage} />}
        {page === 'testimonials' && <TestimonialsPage setPage={setPage} />}
        {page === 'contact'      && <ContactPage      setPage={setPage} />}
      </main>
      <Footer setPage={setPage} navItems={NAV} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
