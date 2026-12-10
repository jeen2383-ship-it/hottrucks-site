import { useEffect, useRef, useState } from 'react'

const services = [
  {
    icon: '🌭',
    title: '푸드트럭',
    desc: '핫도그·츄러스·닭강정·분식까지. 행사 취지와 인원에 맞는 트럭을 골라 연결해 드려요.',
    tag: '메뉴 30종+',
  },
  {
    icon: '☕',
    title: '커피차 · 간식차',
    desc: '행사 분위기와 격려에 딱! 커피·음료·디저트 간식차로 따뜻한 마음을 전해요.',
    tag: '격려·환영 행사',
  },
  {
    icon: '🪄',
    title: '마술 · 버블쇼',
    desc: '마술 + 버블 + 풍선을 30~60분 구성. 영유아·초등·어르신·장애인 참여형까지 연령별로 맞춰요.',
    tag: '연령별 맞춤 구성',
  },
  {
    icon: '📸',
    title: '포토부스',
    desc: '인생네컷 스타일 포토부스로 행사의 추억을 그 자리에서 바로 남겨요.',
    tag: '즉석 인화',
  },
]

export default function ServiceSection() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="service" className="bg-canvas py-14 px-4 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[960px]">
        <span className="text-primary text-xs font-extrabold tracking-widest uppercase">What We Do</span>
        <h2 className="mt-2 text-ink font-extrabold text-2xl sm:text-4xl leading-tight">
          행사에 필요한 즐길거리,
          <br />
          핫트럭스가 다 준비해요
        </h2>

        <div ref={ref} className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={
                'rounded-card bg-canvas-soft border border-mute/20 p-5 hover:-translate-y-1 hover:shadow-soft transition-all duration-500 ' +
                (visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6')
              }
              style={{ transitionDelay: visible ? `${i * 100}ms` : '0ms' }}
            >
              <div className="flex items-center gap-3">
                <span className="h-12 w-12 rounded-2xl bg-canvas text-2xl flex items-center justify-center shadow-soft">{s.icon}</span>
                <h3 className="text-ink font-extrabold text-lg">{s.title}</h3>
              </div>
              <p className="mt-3 text-body text-sm leading-relaxed">{s.desc}</p>
              <span className="mt-3 inline-block rounded-pill bg-primary/10 text-primary text-xs font-bold px-2.5 py-1">{s.tag}</span>
            </div>
          ))}
        </div>

        <p className="mt-5 rounded-card bg-primary text-white text-sm sm:text-base font-bold text-center px-4 py-3.5">
          🎁 공연 + 간식을 한 건으로 묶으면, 견적도 결재도 한 번에!
        </p>
      </div>
    </section>
  )
}
