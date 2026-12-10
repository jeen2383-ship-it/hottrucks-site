export default function Header() {
  const scrollToForm = (e) => {
    e.preventDefault()
    document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-canvas/95 backdrop-blur-sm border-b border-mute/20">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <span className="text-ink font-extrabold tracking-tight text-lg">HOTTRUCKS</span>
        </a>
        <nav aria-label="주요 메뉴" className="hidden lg:flex items-center gap-8 text-sm font-semibold text-body">
          <a href="#service" className="hover:text-primary transition-colors">서비스</a>
          <a href="#audience" className="hover:text-primary transition-colors">이런 행사</a>
          <a href="#process" className="hover:text-primary transition-colors">이용 절차</a>
          <a href="#review" className="hover:text-primary transition-colors">후기</a>
        </nav>
        <a
          href="#quote-form"
          onClick={scrollToForm}
          className="rounded-pill bg-primary text-white text-sm font-bold px-4 py-2.5 active:scale-95 transition-transform"
        >
          견적 문의
        </a>
      </div>
    </header>
  )
}
