import { useState } from 'react'
import { ASSETS } from './hotdogAssets.js'

const CATS = [
  {
    key: 'bun',
    label: '🥖 빵',
    items: [
      { id: 'classic', name: '핫도그 번', price: 1500 },
      { id: 'garlic', name: '갈릭 번', price: 1800 },
      { id: 'burger', name: '버거 번', price: 1800 },
    ],
  },
  {
    key: 'meat',
    label: '🌭 소시지·패티',
    items: [
      { id: 'classic', name: '오리지널', price: 2500 },
      { id: 'spicy', name: '매운소시지', price: 2800 },
      { id: 'patty', name: '버거 패티', price: 3500 },
    ],
  },
  {
    key: 'topping',
    label: '🥗 토핑',
    items: [
      { id: 'lettuce', name: '양상추', price: 500 },
      { id: 'onion', name: '양파', price: 500 },
      { id: 'pickle', name: '피클', price: 500 },
      { id: 'jalapeno', name: '할라피뇨', price: 700 },
      { id: 'cheese', name: '치즈', price: 800 },
      { id: 'bacon', name: '베이컨', price: 1200 },
      { id: 'chicken', name: '닭가슴살', price: 1500 },
      { id: 'beef', name: '소고기', price: 2000 },
      { id: 'pork', name: '포크챱', price: 1500 },
    ],
  },
  {
    key: 'sauce',
    label: '🥫 소스',
    items: [
      { id: 'ketchup', name: '케첩', price: 0 },
      { id: 'mustard', name: '머스타드', price: 0 },
      { id: 'mayo', name: '마요네즈', price: 0 },
    ],
  },
]

const SAUCE_COLOR = { ketchup: '#E84A3A', mustard: '#FACC15', mayo: '#FFFDF5' }
const TOPPING_SLOTS = [
  [96, 112],
  [140, 104],
  [184, 100],
  [226, 110],
  [120, 128],
  [206, 130],
]
const MAX_TOPPINGS = TOPPING_SLOTS.length
const TICKER = ['🌭 푸드트럭', '☕ 커피차·간식차', '🪄 마술·버블쇼', '📸 포토부스', '🎈 풍선 장식', '🍿 간식차']

const won = (n) => n.toLocaleString('ko-KR') + '원'
const findItem = (cat, id) => CATS.find((c) => c.key === cat).items.find((i) => i.id === id)

function Icon({ kind, id, className }) {
  const a = ASSETS[kind][id]
  return <svg viewBox={a.vb} className={className} dangerouslySetInnerHTML={{ __html: a.svg }} />
}

function Layer({ kind, id, transform, sw = '2.2px' }) {
  const a = ASSETS[kind][id]
  return (
    <g transform={transform}>
      <g className="pop" style={{ '--sw': sw }} dangerouslySetInnerHTML={{ __html: a.svg }} />
    </g>
  )
}

export default function HeroBuilder() {
  const [bun, setBun] = useState(null)
  const [meat, setMeat] = useState(null)
  const [toppings, setToppings] = useState([])
  const [sauces, setSauces] = useState([])
  const [cat, setCat] = useState('bun')
  const [msg, setMsg] = useState('')

  const lines = [
    ...(bun ? [{ name: findItem('bun', bun).name, price: findItem('bun', bun).price }] : []),
    ...(meat ? [{ name: findItem('meat', meat).name, price: findItem('meat', meat).price }] : []),
    ...toppings.map((t) => ({ name: findItem('topping', t).name, price: findItem('topping', t).price })),
    ...sauces.map((s) => ({ name: findItem('sauce', s).name, price: 0 })),
  ]
  const total = lines.reduce((s, l) => s + l.price, 0)

  const flash = (t) => {
    setMsg(t)
    setTimeout(() => setMsg(''), 1800)
  }

  const pick = (key, id) => {
    if (key === 'bun') {
      setBun(id)
      if (!meat) setCat('meat')
    }
    if (key === 'meat') {
      setMeat(id)
      if (toppings.length === 0) setCat('topping')
    }
    if (key === 'topping') {
      if (toppings.includes(id)) setToppings(toppings.filter((t) => t !== id))
      else if (toppings.length >= MAX_TOPPINGS) flash(`토핑은 최대 ${MAX_TOPPINGS}개까지예요!`)
      else setToppings([...toppings, id])
    }
    if (key === 'sauce') {
      setSauces(sauces.includes(id) ? sauces.filter((s) => s !== id) : [...sauces, id])
    }
  }

  const isOn = (key, id) =>
    key === 'bun' ? bun === id : key === 'meat' ? meat === id : key === 'topping' ? toppings.includes(id) : sauces.includes(id)

  const reset = () => {
    setBun(null)
    setMeat(null)
    setToppings([])
    setSauces([])
    setCat('bun')
    window.__hotdogMemo = ''
    window.dispatchEvent(new CustomEvent('hotdog-memo', { detail: '' }))
  }

  const goQuote = () => {
    if (lines.length) {
      const memo = lines.map((l) => l.name).join(' + ')
      window.__hotdogMemo = memo
      window.dispatchEvent(new CustomEvent('hotdog-memo', { detail: memo }))
    }
    document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  const goGame = () => document.getElementById('game')?.scrollIntoView({ behavior: 'smooth' })

  const cur = CATS.find((c) => c.key === cat)
  const empty = lines.length === 0

  return (
    <section id="top" className="relative px-4 sm:px-6 pt-24 pb-6">
      <div className="mx-auto max-w-[960px]">
        <div className="text-center">
          <span className="inline-block rounded-pill bg-canvas text-ink text-xs font-extrabold px-3.5 py-1.5 shadow-soft">
            🚚 푸드트럭 · 커피차 · 마술쇼 · 포토부스 행사 원스톱
          </span>
          <h1 className="mt-4 text-white font-extrabold tracking-tight text-[2.1rem] leading-[1.2] sm:text-5xl sm:leading-[1.15] drop-shadow-sm">
            <span className="inline-block rounded-xl bg-primary px-3 py-0.5 -rotate-2 italic font-serif font-bold">완벽한</span>{' '}
            핫도그를
            <br />
            직접 만들어보세요
          </h1>
          <p className="mt-3 text-white/90 text-sm sm:text-base">
            재료를 눌러 쌓아보고, 이 메뉴 그대로 행사 견적을 받아보세요.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-[1fr_290px] md:items-stretch">
          {/* 도마 */}
          <div className="relative">
            <svg viewBox="0 0 400 300" className="w-full max-w-[460px] mx-auto block" role="img" aria-label="핫도그 도마">
              <defs>
                <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#E4BB88" />
                  <stop offset="1" stopColor="#CF9C66" />
                </linearGradient>
              </defs>
              <rect x="14" y="14" width="372" height="276" rx="44" fill="url(#wood)" stroke="#14202B" strokeWidth="4" />
              <rect x="30" y="30" width="340" height="244" rx="34" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
              <circle cx="200" cy="40" r="9" fill="#2C99D6" stroke="#14202B" strokeWidth="3" />

              {empty && (
                <text x="200" y="165" textAnchor="middle" fontSize="19" fontWeight="800" fill="#14202B" fillOpacity=".55">
                  아래 재료를 눌러 쌓아보세요 👇
                </text>
              )}

              <g transform="translate(200 150) scale(1.12) translate(-200 -172)">
                {bun && <Layer key={'b' + bun} kind="bun" id={bun} transform="translate(75 112) scale(3.9)" />}
                {meat && <Layer key={'m' + meat} kind="meat" id={meat} transform="translate(84 92) scale(3.6)" />}
                {toppings.map((t, i) => (
                  <Layer key={'t' + t} kind="topping" id={t} transform={`translate(${TOPPING_SLOTS[i][0]} ${TOPPING_SLOTS[i][1]}) scale(1.2)`} sw="1.6px" />
                ))}
                {sauces.map((s, i) => (
                  <g key={'s' + s} className="pop-s">
                    <path d={`M104 ${166 + i * 12} q12 -12 24 0 t24 0 t24 0 t24 0 t24 0 t24 0`} fill="none" stroke="#14202B" strokeWidth="8" strokeLinecap="round" />
                    <path d={`M104 ${166 + i * 12} q12 -12 24 0 t24 0 t24 0 t24 0 t24 0 t24 0`} fill="none" stroke={SAUCE_COLOR[s]} strokeWidth="4" strokeLinecap="round" />
                  </g>
                ))}
              </g>
            </svg>
            <div
              className={
                'pointer-events-none absolute left-1/2 top-1 -translate-x-1/2 rounded-pill bg-ink text-white text-xs font-bold px-3 py-1.5 transition-opacity ' +
                (msg ? 'opacity-100' : 'opacity-0')
              }
            >
              {msg}
            </div>
          </div>

          {/* 영수증 */}
          <aside className="rounded-2xl bg-canvas p-4 shadow-soft flex flex-col">
            <p className="text-ink font-extrabold tracking-tight text-center">HOTTRUCKS</p>
            <p className="text-center text-[11px] font-bold text-mute">ORDER · 나만의 핫도그</p>
            <div className="mt-3 border-t border-dashed border-mute/60 pt-3 min-h-[120px] flex-1">
              {empty ? (
                <p className="text-body text-sm text-center mt-6">아직 비어 있어요</p>
              ) : (
                <ul className="space-y-1.5">
                  {lines.map((l, i) => (
                    <li key={i} className="flex justify-between text-sm">
                      <span className="text-ink font-semibold">{l.name}</span>
                      <span className="text-body">{l.price ? won(l.price) : '무료'}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="mt-3 border-t border-dashed border-mute/60 pt-3 flex items-baseline justify-between">
              <span className="text-body text-xs font-bold">TOTAL (예시 가격)</span>
              <span className="text-ink text-2xl font-extrabold">{won(total)}</span>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={goQuote}
                className="flex-1 rounded-pill bg-primary text-white text-sm font-bold py-3 shadow-soft active:scale-95 transition-transform"
              >
                견적 받기 ↗
              </button>
              <button
                type="button"
                onClick={reset}
                className="rounded-pill bg-canvas-soft text-ink text-sm font-bold px-4 py-3 active:scale-95 transition-transform"
              >
                다시
              </button>
            </div>
          </aside>
        </div>

        {/* 재료 트레이 */}
        <div className="mt-4 rounded-[28px] bg-canvas p-3 sm:p-4 shadow-soft">
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
            {CATS.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setCat(c.key)}
                className={
                  'shrink-0 rounded-pill px-3.5 py-2 text-sm font-bold transition-colors ' +
                  (cat === c.key ? 'bg-ink text-white' : 'bg-canvas-soft text-ink')
                }
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {cur.items.map((it) => {
              const on = isOn(cur.key, it.id)
              return (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => pick(cur.key, it.id)}
                  className={
                    'shrink-0 w-[88px] rounded-2xl border-2 px-1.5 py-2 flex flex-col items-center gap-1 transition-all active:scale-95 hover:-translate-y-0.5 ' +
                    (on ? 'border-primary bg-primary/10' : 'border-transparent bg-canvas-soft')
                  }
                >
                  <Icon kind={cur.key} id={it.id} className="h-10 w-14" />
                  <span className="text-ink text-xs font-bold leading-tight">{it.name}</span>
                  <span className="text-body text-[11px]">{it.price ? won(it.price) : '무료'}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={goGame}
            className="rounded-pill bg-ink text-white text-sm font-bold px-5 py-3 active:scale-95 hover:-translate-y-0.5 transition-transform"
          >
            🎮 진짜 장사 게임(90초) 도전 ↓
          </button>
        </div>

        <div className="mt-6 bg-primary text-white overflow-hidden py-3 rounded-pill">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {TICKER.concat(TICKER).map((t, i) => (
                  <span key={k + '-' + i} className="mx-5 text-sm font-extrabold whitespace-nowrap">
                    {t}
                    <span className="ml-10 opacity-60">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
