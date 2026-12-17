import { StrictMode, useEffect, useRef, useState, type CSSProperties, type Ref } from 'react'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import printerMaster from './assets/printer-master.jpeg'
import './styles.css'

const items = ['Overthinking', 'Existential crisis', 'Job market', 'Bad decisions']

type Phase = 'ready' | 'processing' | 'printing' | 'denied'

const lcdCopy: Record<Phase, [string, string]> = {
  ready: ['2026 Return Request', '4 items · ready'],
  processing: ['Processing request', '4 items · received'],
  printing: ['Printing receipt', 'Return request #0001'],
  denied: ['Request denied', 'Press process to reprint'],
}

function PaperReceipt({ stampRef }: { stampRef: Ref<HTMLDivElement> }) {
  return (
    <article className="receipt-paper" aria-label="Collective return receipt">
      <div className="receipt-contents">
        <header className="receipt-header">
          <strong>Returns Department</strong>
          <span>Est. 2026</span>
        </header>
        <p className="receipt-number">Return request #0001</p>
        <ol className="receipt-items">
          {items.map((item) => (
            <li key={item}>
              <div><span>{item}</span><span>×1</span></div>
            </li>
          ))}
        </ol>
        <p className="receipt-reason">Reason: Did not order.</p>
        <div className="receipt-impression">
          <div className="receipt-stamp" ref={stampRef}>Return denied</div>
        </div>
        <p className="receipt-punchline">All character development<br />is non-refundable.</p>
        <footer className="receipt-footer">
          <p>Thank you for your patience.</p>
          <svg className="receipt-barcode" viewBox="0 0 104 15" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 0v15m5-15v15m8-15v15m5-15v15m5-15v15m8-15v15m4-15v15m10-15v15m5-15v15m8-15v15m5-15v15m9-15v15m5-15v15m8-15v15m8-15v15m4-15v15" />
            <path className="barcode-wide" d="M13 0v15m18-15v15m13-15v15m14-15v15m14-15v15m13-15v15m8-15v15" />
          </svg>
        </footer>
      </div>
    </article>
  )
}

function App() {
  const [phase, setPhase] = useState<Phase>('ready')
  const processKey = useRef<HTMLButtonElement>(null)
  const paper = useRef<HTMLDivElement>(null)
  const stamp = useRef<HTMLDivElement>(null)
  const print = useRef<gsap.core.Timeline | null>(null)
  const busy = useRef(false)
  const printing = phase === 'processing' || phase === 'printing'
  const [lcdHeading, lcdDetail] = lcdCopy[phase]

  function processRequest() {
    if (busy.current || !processKey.current || !paper.current || !stamp.current) return

    busy.current = true
    const button = processKey.current
    const sheet = paper.current
    const impression = stamp.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setPhase('processing')

    const timeline = gsap.timeline({
      onComplete: () => {
        busy.current = false
        setPhase('denied')
      },
    })
    print.current = timeline

    timeline.fromTo(button, { '--press': 1 }, { '--press': 0, duration: reduceMotion ? 0.01 : 0.22, ease: 'power2.out' }, 0)
    if (phase === 'denied') {
      timeline.to(sheet, { y: reduceMotion ? 0 : 16, opacity: 0, duration: reduceMotion ? 0.01 : 0.19 }, 0)
    }

    timeline
      .set(sheet, { '--feed': '0%', opacity: 1, x: 0, y: 0 }, 0.22)
      .set(impression, { opacity: 0, scale: 1.32, rotation: -6 }, 0.22)
      .call(() => setPhase('printing'), [], 0.6)

    if (reduceMotion) {
      timeline
        .set(sheet, { '--feed': '100%' }, 0.61)
        .set(impression, { opacity: 1, scale: 1 }, 0.68)
      return
    }

    timeline
      .to(sheet, { '--feed': '15%', duration: 0.38, ease: 'steps(4)' }, 0.6)
      .to(sheet, { '--feed': '86%', duration: 2.02, ease: 'steps(16)' })
      .to(sheet, { '--feed': '100%', duration: 0.5, ease: 'steps(4)' })
      .addLabel('stamp', '+=0.12')
      .to(sheet, { x: 0.48, duration: 0.047, yoyo: true, repeat: 59, ease: 'sine.inOut' }, 0.62)
      .to(impression, { opacity: 1, scale: 0.96, duration: 0.085, ease: 'power3.in' }, 'stamp')
      .to(impression, { scale: 1, duration: 0.13, ease: 'power2.out' }, 'stamp+=0.085')
      .to(sheet, { y: 1.7, x: -0.65, duration: 0.04 }, 'stamp+=0.085')
      .to(sheet, { y: -0.55, x: 0.35, duration: 0.055 })
      .to(sheet, { y: 0, x: 0, duration: 0.1 })
  }

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Enter' && event.target === document.body && !event.repeat) {
        event.preventDefault()
        processRequest()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  })

  useEffect(() => () => {
    print.current?.kill()
  }, [])

  return (
    <main className="department">
      <header className="department-header">
        <h1>Returns Department <span>— 2026</span></h1>
        <p className="terminal-status"><span aria-hidden="true" />Terminal online</p>
      </header>

      <div className="scene" style={{ '--printer-image': `url("${printerMaster}")` } as CSSProperties}>
        <img
          className="machine-image"
          src={printerMaster}
          width={2720}
          height={1530}
          alt="Ivory returns terminal with a green LCD, a burgundy PROCESS key, and a receipt slot"
          fetchPriority="high"
        />

        <div className="lcd" role="status" aria-atomic="true">
          <div className="lcd-text">
            <span>{lcdHeading}</span>
            <span>{lcdDetail}</span>
          </div>
        </div>

        <button type="button" className="machine-key" aria-label="Process return"
          aria-disabled={printing} ref={processKey} onClick={processRequest} />
        <div className={printing ? 'machine-light machine-light--processing' : 'machine-light'} aria-hidden="true" />

        <div className="paper-assembly" ref={paper} aria-hidden={phase !== 'denied'}>
          <div className="paper-path">
            <div className="paper-opening">
              <PaperReceipt stampRef={stamp} />
            </div>
          </div>
        </div>
        <div className="paper-slot-lip" aria-hidden="true" />
      </div>
      <svg className="ink-filter" width="0" height="0" aria-hidden="true">
        <filter id="stamp-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.69" numOctaves="2" seed="26" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  8 0 0 0 -1.55"
            result="wear"
          />
          <feComposite in="SourceGraphic" in2="wear" operator="in" />
        </filter>
      </svg>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
