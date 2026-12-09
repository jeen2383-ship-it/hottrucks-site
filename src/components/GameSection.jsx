export default function GameSection() {
  return (
    <section className="bg-canvas-soft py-12 px-4 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-4xl">
        <span className="text-primary text-xs font-extrabold tracking-widest uppercase">Mini Game</span>
        <h2 className="mt-2 text-ink font-extrabold text-2xl sm:text-4xl leading-tight">
          핫트럭스 사장님이 되어보세요
        </h2>
        <p className="mt-3 text-body text-sm sm:text-base leading-relaxed">
          90초 동안 핫도그와 햄버거를 만들어 최고 매출에 도전!
        </p>

        <div className="mt-6 overflow-hidden rounded-card shadow-soft bg-canvas">
          <iframe
            src="/games/hot-trucks-minigame.html"
            title="핫트럭스 미니게임"
            loading="lazy"
            className="block w-full border-0 h-[720px] sm:h-[760px]"
          />
        </div>
      </div>
    </section>
  )
}
