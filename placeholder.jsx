// Botanical placeholder — subtly striped, monospace label, consistent tone.
// Props: label, ratio ('portrait' | 'landscape' | 'square' | 'tall'), tone (0..1)
const Placeholder = ({ label, ratio = 'portrait', tone = 0.5, className = '', style = {} }) => {
  const ratios = {
    portrait: '3 / 4',
    landscape: '4 / 3',
    square: '1 / 1',
    tall: '3 / 5',
    wide: '16 / 9',
    hero: '5 / 4',
  };
  // Derive a subtle tint from the accent color via CSS var
  return (
    <div
      className={`placeholder ${className}`}
      style={{
        aspectRatio: ratios[ratio] || ratios.portrait,
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--surface)',
        ...style,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 400 400"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', inset: 0, display: 'block' }}
        aria-hidden="true"
      >
        <defs>
          <pattern id={`stripe-${label.replace(/\W/g, '')}`} patternUnits="userSpaceOnUse" width="14" height="14" patternTransform="rotate(35)">
            <rect width="14" height="14" fill="var(--surface)" />
            <line x1="0" y1="0" x2="0" y2="14" stroke="var(--accent)" strokeOpacity={0.09 + tone * 0.06} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="400" fill={`url(#stripe-${label.replace(/\W/g, '')})`} />
        {/* soft vignette dot, hinting a subject */}
        <circle cx="200" cy="200" r="88" fill="var(--accent)" fillOpacity={0.06 + tone * 0.04} />
        <circle cx="200" cy="200" r="44" fill="var(--accent)" fillOpacity={0.05} />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: 12,
          bottom: 12,
          right: 12,
          fontFamily: 'var(--mono)',
          fontSize: 10,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--ink)',
          opacity: 0.55,
          display: 'flex',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <span>{label}</span>
        <span style={{ opacity: 0.7 }}>ptm ◦ img</span>
      </div>
    </div>
  );
};

window.Placeholder = Placeholder;
