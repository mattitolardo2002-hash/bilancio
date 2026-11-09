// Animazione d'apertura: il logo si costruisce (barre che crescono, linea che si
// disegna, riflesso), poi compare il nome e tutto si dissolve nello sblocco.
// Si salta toccando lo schermo; niente animazione se l'iPhone chiede meno movimento.
import { useEffect, useState } from 'react';

const NOME = 'Bilancio';
const DURATA = 3700;

export function Avvio({ onFine }: { onFine: () => void }) {
  const [uscita, setUscita] = useState(false);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return onFine();
    let t2 = 0;
    const esci = () => {
      setUscita(true);
      t2 = window.setTimeout(onFine, 650);
    };
    const t1 = window.setTimeout(esci, DURATA);
    const salta = () => { window.clearTimeout(t1); esci(); };
    window.addEventListener('keydown', salta, { once: true });
    window.addEventListener('pointerdown', salta, { once: true });
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('keydown', salta);
      window.removeEventListener('pointerdown', salta);
    };
  }, [onFine]);

  return (
    <div className={`avvio ${uscita ? 'esce' : ''}`} aria-hidden="true">
      <div className="avvio-bagliore" />
      <svg className="avvio-logo" viewBox="100 100 824 824">
        <defs>
          <linearGradient id="av-fondo" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stopColor="#3a7ff0" />
            <stop offset="0.45" stopColor="#1a4bb0" />
            <stop offset="1" stopColor="#0a1c46" />
          </linearGradient>
          <radialGradient id="av-luce" cx="0.28" cy="0.12" r="0.75">
            <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
            <stop offset="0.55" stopColor="#fff" stopOpacity="0.04" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="av-barra" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#b9d3ff" />
          </linearGradient>
          <linearGradient id="av-linea" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#8fc2ff" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <linearGradient id="av-riflesso" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <filter id="av-alone" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="16" /></filter>
          <clipPath id="av-forma"><rect x="100" y="100" width="824" height="824" rx="186" /></clipPath>
        </defs>
        <g className="avvio-forma">
          <rect x="100" y="100" width="824" height="824" rx="186" fill="url(#av-fondo)" />
          <g clipPath="url(#av-forma)">
            <rect x="100" y="100" width="824" height="824" fill="url(#av-luce)" />
            <g stroke="#fff" strokeOpacity="0.07" strokeWidth="4">
              <line x1="100" y1="420" x2="924" y2="420" /><line x1="100" y1="560" x2="924" y2="560" /><line x1="100" y1="700" x2="924" y2="700" />
            </g>
            <line x1="232" y1="772" x2="792" y2="772" stroke="#fff" strokeOpacity="0.22" strokeWidth="6" strokeLinecap="round" />
            <g className="avvio-barre">
              <rect className="b1" x="262" y="572" width="118" height="200" rx="30" fill="url(#av-barra)" fillOpacity="0.45" />
              <rect className="b2" x="453" y="470" width="118" height="302" rx="30" fill="url(#av-barra)" fillOpacity="0.72" />
              <rect className="b3" x="644" y="356" width="118" height="416" rx="30" fill="url(#av-barra)" />
            </g>
            <path className="avvio-alone" d="M236 548 C 320 500, 380 440, 470 430 S 610 400, 760 262" fill="none" stroke="#9fd0ff" strokeOpacity="0.5" strokeWidth="26" strokeLinecap="round" filter="url(#av-alone)" pathLength={1} />
            <path className="avvio-linea" d="M236 548 C 320 500, 380 440, 470 430 S 610 400, 760 262" fill="none" stroke="url(#av-linea)" strokeWidth="15" strokeLinecap="round" pathLength={1} />
            <rect className="avvio-riflesso" x="-300" y="60" width="260" height="920" fill="url(#av-riflesso)" transform="skewX(-18)" />
          </g>
          <rect x="102" y="102" width="820" height="820" rx="184" fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="4" />
        </g>
      </svg>
      <div className="avvio-nome">
        {NOME.split('').map((c, i) => (
          <span key={i} style={{ animationDelay: `${1450 + i * 45}ms` }}>{c === ' ' ? ' ' : c}</span>
        ))}
      </div>
      <figure className="avvio-motto">
        <blockquote>“Il rischio nasce dal non sapere cosa stai facendo.”</blockquote>
        <figcaption>Warren Buffett</figcaption>
      </figure>
    </div>
  );
}
