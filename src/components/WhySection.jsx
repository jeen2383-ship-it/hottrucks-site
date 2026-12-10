import { useEffect, useRef, useState } from 'react'

const features = [
  {
    icon: '🎪',
    title: '한 번에 해결',
    desc: '푸드트럭·커피차·공연·포토부스를 한 곳에서 견적 받고 한 번에 진행해요.',
  },
  {
    icon: '📑',
    title: '서류·행정까지',
    desc: '견적서, 사업자등록증, 경력조회 동의서, 결과보고서·만족도 조사까지 챙겨드려요.',
  },
  {
    icon: '💰',
    title: '결재 방법도 안내',
    desc: '기관 유형별로 어떤 예산 항목으로 올리면 되는지 알려드려요.',
  },
  {
    icon: '🎖️',
    title: '10년 군 경험',
    desc: '출입 신청·식중독 예방 교육 같은 까다로운 절차도 경험으로 처리해요.',
  },
]

export default function WhySection() {
  const gridRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="why" className="bg-canvas py-14 px-4 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[960px]">
        <span className="text-primary text-xs font-extrabold tracking-widest uppercase">Why Hottrucks</span>
        <h2 className="mt-2 text-ink font-extrabold text-2xl sm:text-4xl leading-tight">
          담당자님은 날짜만 정해주세요
        </h2>
        <p className="mt-4 text-body text-sm sm:text-base leading-relaxed">
          섭외, 서류, 현장 운영까지 핫트럭스가 맡습니다.
        </p>

        <div ref={gridRef} className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={
                'rounded-card bg-canvas-soft p-5 transition-all duration-700 ease-out hover:-translate-y-1 ' +
                (visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8')
              }
              style={{ transitionDelay: visible ? `${i * 120}ms` : '0ms' }}
            >
              <h3 className="text-ink font-bold text-lg">
                <span className="mr-1.5">{f.icon}</span>
                {f.title}
              </h3>
              <p className="mt-2 text-body text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
