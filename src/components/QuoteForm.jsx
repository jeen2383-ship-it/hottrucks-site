import { useEffect, useState } from 'react'

// ntfy.sh 알림 토픽 (진이 ntfy 앱에서 구독해야 하는 이름과 동일해야 함)
const NTFY_TOPIC = 'hottrucks-quote-ajpnpub56e'

const SERVICES = ['푸드트럭', '커피차·간식차', '마술·버블쇼', '포토부스']

const initialForm = {
  services: [],
  region: '',
  position: '',
  contact: '',
  eventType: '',
  headcount: '',
}

export default function QuoteForm() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [memo, setMemo] = useState(() => (typeof window !== 'undefined' ? window.__hotdogMemo || '' : ''))

  useEffect(() => {
    const on = (e) => setMemo(e.detail || '')
    window.addEventListener('hotdog-memo', on)
    return () => window.removeEventListener('hotdog-memo', on)
  }, [])

  const toggleService = (s) =>
    setForm((f) => ({
      ...f,
      services: f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s],
    }))

  const handleChange = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.region || !form.position || !form.contact || !form.eventType || !form.headcount) {
      setError('모든 항목을 입력해 주세요.')
      return
    }
    setError('')

    // ntfy.sh로 알림 전송 → 진의 휴대폰에 즉시 푸시 알림
    try {
      await fetch(`https://ntfy.sh/${NTFY_TOPIC}`, {
        method: 'POST',
        headers: {
          'Title': 'HOTTRUCKS Quote Request',
          'Priority': 'high',
          'Tags': 'bell',
        },
        body:
          `새 견적 신청이 들어왔어요!\n` +
          (memo ? `만든 메뉴: ${memo}\n` : '') +
          `관심서비스: ${form.services.length ? form.services.join(', ') : '(미선택)'}\n` +
          `지역: ${form.region}\n` +
          `직책: ${form.position}\n` +
          `연락처: ${form.contact}\n` +
          `행사형태: ${form.eventType}\n` +
          `예상인원: ${form.headcount}명`,
      })
    } catch (err) {
      console.error('알림 전송 실패:', err)
    }

    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section id="quote-form" className="bg-canvas-soft py-16 px-4 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto h-14 w-14 rounded-full bg-primary flex items-center justify-center text-white text-2xl font-bold">
            ✓
          </div>
          <h2 className="mt-5 text-ink font-extrabold text-2xl">신청이 접수되었습니다</h2>
          <p className="mt-3 text-body text-sm leading-relaxed">
            빠른 시일 내로 연락드리겠습니다.
          </p>
          <button
            onClick={() => {
              setForm(initialForm)
              setSubmitted(false)
            }}
            className="mt-6 rounded-pill border border-mute/30 text-ink text-sm font-bold px-6 py-3"
          >
            다시 신청하기
          </button>
        </div>
      </section>
    )
  }

  return (
    <section id="quote-form" className="bg-canvas-soft py-14 px-4 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-xl lg:max-w-[960px] lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <span className="text-primary text-xs font-extrabold tracking-widest uppercase">Get a Quote</span>
          <h2 className="mt-2 text-ink font-extrabold text-2xl sm:text-4xl leading-tight">
            무료 견적 신청
          </h2>
          <p className="mt-4 text-body text-sm sm:text-base leading-relaxed">
            행사 정보를 남겨주시면 확인 후 연락드리겠습니다.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-3 lg:mt-0">
          {memo && (
            <p className="rounded-card bg-primary/10 text-primary text-sm font-bold px-4 py-3">
              🌭 내가 만든 메뉴: {memo}
            </p>
          )}
          <div>
            <p className="text-ink text-sm font-bold">어떤 서비스가 궁금하세요? (복수 선택)</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SERVICES.map((s) => {
                const on = form.services.includes(s)
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleService(s)}
                    className={
                      'rounded-pill border px-3.5 py-2 text-sm font-bold transition-colors ' +
                      (on ? 'bg-primary border-primary text-white' : 'bg-canvas border-mute/30 text-ink')
                    }
                  >
                    {s}
                  </button>
                )
              })}
            </div>
          </div>

          <input
            type="text"
            value={form.region}
            onChange={handleChange('region')}
            placeholder="행사 지역 (예: 경기도 수원시)"
            className="w-full rounded-card bg-canvas border border-mute/30 text-ink placeholder-mute px-4 py-3.5 text-base focus:outline-none focus:border-primary"
          />

          <input
            type="text"
            value={form.position}
            onChange={handleChange('position')}
            placeholder="소속 및 직책 (예: 00어린이집 원장)"
            className="w-full rounded-card bg-canvas border border-mute/30 text-ink placeholder-mute px-4 py-3.5 text-base focus:outline-none focus:border-primary"
          />

          <input
            type="tel"
            value={form.contact}
            onChange={handleChange('contact')}
            placeholder="연락처 (예: 010-0000-0000)"
            className="w-full rounded-card bg-canvas border border-mute/30 text-ink placeholder-mute px-4 py-3.5 text-base focus:outline-none focus:border-primary"
          />

          <input
            type="text"
            value={form.eventType}
            onChange={handleChange('eventType')}
            placeholder="행사 형태 (예: 어린이날 행사, 부대개방행사)"
            className="w-full rounded-card bg-canvas border border-mute/30 text-ink placeholder-mute px-4 py-3.5 text-base focus:outline-none focus:border-primary"
          />

          <input
            type="number"
            inputMode="numeric"
            min="1"
            value={form.headcount}
            onChange={handleChange('headcount')}
            placeholder="예상 인원 (예: 150)"
            className="w-full rounded-card bg-canvas border border-mute/30 text-ink placeholder-mute px-4 py-3.5 text-base focus:outline-none focus:border-primary"
          />

          {error && <p className="text-primary text-sm font-semibold">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-pill bg-primary text-white font-bold px-6 py-4 text-base active:scale-95 transition-transform"
          >
            신청하기
          </button>
        </form>
      </div>
    </section>
  )
}
