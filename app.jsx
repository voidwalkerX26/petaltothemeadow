const { useState, useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "bone",
  "type": "editorial",
  "galleryLayout": "editorial"
}/*EDITMODE-END*/;

const PALETTE_SWATCHES = {
  bone:  ['#FAF7F2', '#C9B99B', '#5E6B52', '#23241E'],
  olive: ['#F6F4EF', '#A8B39A', '#5E6B52', '#1F2A1C'],
  blush: ['#FBF6F4', '#D7A89E', '#6D5E58', '#2A1D1B'],
  stone: ['#FFFFFF', '#C6C4BD', '#3A3A36', '#171614'],
};

const App = () => {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply palette + type to <html>
  useEffect(() => {
    document.documentElement.dataset.palette = tweaks.palette;
    document.documentElement.dataset.type = tweaks.type;
  }, [tweaks.palette, tweaks.type]);

  const onNav = (id) => {
    const map = {
      top: 'top', work: 'work', services: 'services',
      journal: 'journal', contact: 'contact', inquire: 'contact',
    };
    const el = document.getElementById(map[id] || id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Nav onNav={onNav} />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Gallery layout={tweaks.galleryLayout} />
      <Testimonials />
      <Instagram />
      <Contact />
      <Footer />

      <TweaksPanel title="Tweaks">
        <TweakSection title="Palette" subtitle="Swap the whole site's color story">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {Object.entries(PALETTE_SWATCHES).map(([key, swatches]) => (
              <button
                key={key}
                onClick={() => setTweak('palette', key)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  padding: 10,
                  border: tweaks.palette === key ? '1.5px solid #23241E' : '1px solid rgba(0,0,0,0.12)',
                  background: tweaks.palette === key ? 'rgba(0,0,0,0.04)' : 'transparent',
                  borderRadius: 6,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', height: 22, borderRadius: 3, overflow: 'hidden' }}>
                  {swatches.map((c, i) => (
                    <div key={i} style={{ background: c, flex: 1 }} />
                  ))}
                </div>
                <span style={{ fontFamily: 'JetBrains Mono, ui-monospace, monospace', fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                  {key}
                </span>
              </button>
            ))}
          </div>
        </TweakSection>

        <TweakSection title="Typography" subtitle="Display / body pairing">
          <TweakRadio
            value={tweaks.type}
            onChange={(v) => setTweak('type', v)}
            options={[
              { value: 'editorial', label: 'Editorial', hint: 'Cormorant + DM Sans' },
              { value: 'modern',    label: 'Modern',    hint: 'Manrope' },
              { value: 'classic',   label: 'Classic',   hint: 'Playfair + Work Sans' },
            ]}
          />
        </TweakSection>

        <TweakSection title="Gallery layout" subtitle="Pick a rhythm">
          <TweakRadio
            value={tweaks.galleryLayout}
            onChange={(v) => setTweak('galleryLayout', v)}
            options={[
              { value: 'editorial', label: 'Editorial',  hint: 'Asymmetric magazine grid' },
              { value: 'uniform',   label: 'Uniform',    hint: 'Clean 3-col grid' },
              { value: 'masonry',   label: 'Masonry',    hint: 'Pinterest-style' },
            ]}
          />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
