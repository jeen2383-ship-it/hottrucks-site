const audiences = [
  { icon: '🪖', title: '군부대', desc: '부대개방행사 · 체육대회 · 훈련 · 이취임식' },
  { icon: '🏛️', title: '지자체 · 공공기관', desc: '직원 행사 · 축제 · 청렴문화제 · 시무식' },
  { icon: '🧸', title: '어린이집 · 유치원 · 돌봄센터', desc: '어린이날 · 부모참여수업 · 가정의 달' },
  { icon: '🧓', title: '복지관 · 요양원 · 장애인시설', desc: '어버이날 · 노인의 날 · 장애인의 날' },
  { icon: '🎓', title: '학교 · 학군단', desc: '축제 · 입영훈련 · 임관 행사' },
  { icon: '⛪', title: '교회 · 기업 · 마을', desc: '절기 행사 · 송년회 · 입주민 행사' },
]

const calendar = [
  { m: '2월', t: '졸업·입학' },
  { m: '4월', t: '장애인의 날' },
  { m: '5월', t: '어린이날 · 가정의 달 · 어버이날' },
  { m: '7~8월', t: '여름방학 프로그램' },
  { m: '9~10월', t: '추석 · 노인의 날 · 가을 축제' },
  { m: '12월', t: '크리스마스 · 송년' },
]

export default function AudienceSection() {
  return (
    <section id="audience" className="bg-canvas-soft py-14 px-4 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[960px]">
        <span className="text-primary text-xs font-extrabold tracking-widest uppercase">Who Calls Us</span>
        <h2 className="mt-2 text-ink font-extrabold text-2xl sm:text-4xl leading-tight">
          이런 곳에서 불러주세요
        </h2>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {audiences.map((a) => (
            <div
              key={a.title}
              className="rounded-card bg-canvas border border-mute/20 p-4 flex items-start gap-3 hover:-translate-y-1 hover:shadow-soft transition-all"
            >
              <span className="text-3xl leading-none">{a.icon}</span>
              <div>
                <h3 className="text-ink font-bold text-base">{a.title}</h3>
                <p className="mt-1 text-body text-sm leading-relaxed">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-card bg-canvas border border-mute/20 p-5">
          <h3 className="text-ink font-extrabold text-lg">📅 1년 행사 캘린더</h3>
          <p className="mt-1 text-body text-sm">행사가 몰리는 시즌은 일찍 마감돼요.</p>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {calendar.map((c) => (
              <li key={c.m} className="flex items-center gap-3 rounded-xl bg-canvas-soft px-3 py-2.5">
                <span className="shrink-0 rounded-pill bg-primary text-white text-xs font-extrabold px-2.5 py-1">{c.m}</span>
                <span className="text-ink text-sm font-semibold">{c.t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-primary text-sm font-bold">
            💡 내년 행사 예산은 12~1월에 편성돼요. 날짜를 미리 잡아두세요!
          </p>
        </div>
      </div>
    </section>
  )
}
