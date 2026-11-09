import { useEffect, useState } from 'react';
import { IconBackspace, IconFaceId, IconShieldCheck } from '@tabler/icons-react';
import { attivaBlocco, creaPasskey, faceIdDisponibile } from '../dati/blocco';
import logo from '../risorse/logo.svg';

// Primo avvio (o app appena aggiunta alla Home): prima di entrare si sceglie
// il codice di 6 cifre e si collega Face ID. Senza blocco l'app non si apre.
export function PrimoBlocco({ onFatto }: { onFatto: () => void }) {
  const [passo, setPasso] = useState<'codice' | 'ripeti' | 'faceid'>('codice');
  const [codice, setCodice] = useState('');
  const [primo, setPrimo] = useState('');
  const [errore, setErrore] = useState('');
  const [faceId, setFaceId] = useState(false);
  const [lavoro, setLavoro] = useState(false);

  useEffect(() => {
    faceIdDisponibile().then(setFaceId);
  }, []);

  const premi = async (t: string) => {
    setErrore('');
    const nuovo = t === '⌫' ? codice.slice(0, -1) : (codice + t).slice(0, 6);
    setCodice(nuovo);
    if (nuovo.length < 6) return;
    if (passo === 'codice') {
      setPrimo(nuovo);
      setCodice('');
      setPasso('ripeti');
    } else if (nuovo !== primo) {
      setCodice('');
      setPrimo('');
      setPasso('codice');
      setErrore('I due codici non coincidono: ricomincia');
    } else if (faceId) {
      setPasso('faceid');
    } else {
      await attivaBlocco(nuovo, undefined);
      onFatto();
    }
  };

  // Face ID si chiede dopo un tocco: l'iPhone lo permette solo così.
  const collegaFaceId = async (usa: boolean) => {
    setLavoro(true);
    let credenziale: string | undefined;
    if (usa) {
      try {
        credenziale = await creaPasskey();
      } catch {
        setErrore('Face ID non attivato: puoi riprovare o usare solo il codice');
        setLavoro(false);
        return;
      }
    }
    await attivaBlocco(primo, credenziale);
    onFatto();
  };

  if (passo === 'faceid')
    return (
      <div className="blocco">
        <img className="blocco-logo" src={logo} alt="" aria-hidden="true" />
        <h1>Attiva Face ID</h1>
        <p className="testo-tenue">Entrerai guardando l'iPhone. Il codice resta come riserva, se Face ID non funziona.</p>
        <div className="fila-pulsanti spazio-sopra" style={{ width: '100%', flexDirection: 'column' }}>
          <button type="button" className="pulsante primario grande" onClick={() => collegaFaceId(true)} disabled={lavoro}>
            <IconFaceId size={22} stroke={1.7} /> Attiva Face ID
          </button>
          <button type="button" className="pulsante" onClick={() => collegaFaceId(false)} disabled={lavoro}>
            Solo codice
          </button>
        </div>
        <p className="messaggio errore centrato" role="alert">{errore}</p>
      </div>
    );

  return (
    <div className="blocco">
      <img className="blocco-logo" src={logo} alt="" aria-hidden="true" />
      <h1>{passo === 'codice' ? 'Proteggi Patrimonio' : 'Ripeti il codice'}</h1>
      <p className="testo-tenue">
        {passo === 'codice' ? (
          <><IconShieldCheck size={15} stroke={1.8} style={{ verticalAlign: '-2px' }} /> Scegli un codice di 6 cifre per aprire l'app</>
        ) : (
          'Scrivilo ancora una volta per conferma'
        )}
      </p>
      <div className="pallini" aria-label={`${codice.length} cifre su 6`}>
        {Array.from({ length: 6 }, (_, i) => <span key={i} className={i < codice.length ? 'pieno' : ''} />)}
      </div>
      <p className="messaggio errore centrato" role="alert">{errore}</p>
      <div className="tastierino blocco-tasti">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((t, i) =>
          t === '' ? (
            <span key={i} />
          ) : (
            <button key={t} type="button" onClick={() => premi(t)} aria-label={t === '⌫' ? 'Cancella' : t}>
              {t === '⌫' ? <IconBackspace size={24} stroke={1.6} /> : t}
            </button>
          ),
        )}
      </div>
    </div>
  );
}
