const career = [
  { label: '복무', value: '육군' },
  { label: '복무기간', value: '2013 ~ 2023 (10년)' },
  { label: '최종계급', value: '대위' },
  { label: '최종보직', value: '중대장' },
  { label: '주요근무지', value: '27사단 · 2사단 신병교육대대 · 육군학생군사학교 · 55사단' },
]

export default function TrustSection() {
  return (
    <section id="founder" className="bg-canvas py-14 px-4 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[960px]">
        <span className="text-primary text-xs font-extrabold tracking-widest uppercase">Why Trust Us</span>
        <h2 className="mt-2 text-ink font-extrabold text-2xl sm:text-4xl leading-tight">
          10년 군 복무 노하우로
          <br />
          어떤 행사든 책임지고 운영합니다
        </h2>

        <div className="mt-8 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
          <div>
            <div className="flex items-center justify-center gap-3 lg:justify-start">
              <img src="/founder-v2.webp" alt="핫트럭스 손진 대표" className="w-[136px] sm:w-[163px] h-auto object-contain" />
              <p className="text-ink font-bold text-base">손진 대표</p>
            </div>

            <blockquote className="mt-4 text-body text-sm leading-relaxed text-center lg:text-left lg:text-base">
              "제가 사랑했던 군 조직에서 시작해,
              <br className="hidden lg:block" />
              이제는 더 많은 분들의 행사가
              <br className="hidden lg:block" />
              더 즐거운 추억이 되도록 돕겠습니다."
            </blockquote>
          </div>

          <div className="mt-6 rounded-card bg-canvas-soft border border-mute/20 divide-y divide-mute/20 overflow-hidden lg:mt-0">
            {career.map((c) => (
              <div key={c.label} className="flex items-center gap-3 px-4 py-3 lg:px-5">
                <span className="shrink-0 w-12 flex justify-between lg:w-24 lg:justify-start">
                  {c.label.split('').map((ch, i) => (
                    <span key={i} className="text-mute text-[11px] font-bold">{ch}</span>
                  ))}
                </span>
                <span className="text-ink text-sm font-semibold">{c.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
