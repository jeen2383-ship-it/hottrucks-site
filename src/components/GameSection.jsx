export default function GameSection() {
  return (
    <section id="game" className="bg-canvas-soft py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-[960px]">
        <div className="flex items-end justify-between gap-3">
          <div>
            <span className="text-primary text-xs font-extrabold tracking-widest uppercase">Mini Game</span>
            <h2 className="mt-2 text-ink font-extrabold text-2xl sm:text-3xl leading-tight">
              이번엔 진짜 장사! 사장님 도전
            </h2>
            <p className="mt-2 text-body text-sm sm:text-base">
              90초 동안 핫도그와 햄버거를 만들어 최고 매출에 도전! 🌭🍔
            </p>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-card shadow-soft bg-canvas">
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
