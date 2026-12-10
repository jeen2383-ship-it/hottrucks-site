const ticker = ['🌭 푸드트럭', '☕ 커피차·간식차', '🪄 마술·버블쇼', '📸 포토부스', '🎈 풍선 장식', '🍿 간식차']

export default function Hero() {
  const go = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="top" className="relative bg-canvas pt-10 sm:pt-12 overflow-hidden">
      <div className="relative px-5 sm:px-8 sm:grid sm:grid-cols-2 sm:items-center sm:gap-8">
        <div>
          <span className="inline-block rounded-pill bg-primary/10 text-primary text-xs font-extrabold px-3 py-1.5">
            행사 원스톱 파트너 · 핫트럭스
          </span>
          <h1 className="mt-4 text-ink font-extrabold tracking-tight text-[2.2rem] leading-[1.2] sm:text-5xl sm:leading-[1.15]">
            먹고, 보고, 찍고
            <br />
            행사는 <span className="text-primary">핫트럭스</span> 하나로
          </h1>
          <p className="mt-4 text-body text-base sm:text-lg leading-relaxed">
            푸드트럭 · 커피차 · 마술/버블쇼 · 포토부스.
            <br />
            견적부터 행정 서류까지 한 번에 맞춰드려요.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href="#quote-form"
              onClick={go('quote-form')}
              className="inline-block rounded-pill bg-primary text-white text-center font-bold px-6 py-3.5 shadow-soft active:scale-95 hover:-translate-y-0.5 transition-transform"
            >
              30초 만에 무료 견적 받기
            </a>
            <a
              href="#game"
              onClick={go('game')}
              className="inline-block rounded-pill bg-ink text-white text-center font-bold px-6 py-3.5 active:scale-95 hover:-translate-y-0.5 transition-transform"
            >
              🎮 게임 한 판 하고 가기
            </a>
          </div>
        </div>

        <div className="relative mt-6 sm:mt-0">
          <img src="/hero-truck.webp" alt="핫트럭스 푸드트럭" className="w-full h-auto object-cover rounded-card" />
          <span className="floaty absolute -top-1 right-2 text-4xl select-none">🪄</span>
          <span className="floaty absolute bottom-3 left-1 text-3xl select-none" style={{ animationDelay: '0.8s' }}>📸</span>
        </div>
      </div>

      <div className="mt-8 bg-primary text-white overflow-hidden py-3">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {ticker.concat(ticker).map((t, i) => (
                <span key={k + '-' + i} className="mx-5 text-sm font-extrabold whitespace-nowrap">
                  {t}
                  <span className="ml-10 opacity-60">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
