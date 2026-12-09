import { ArrowRight, Building2, House, MapPin, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const HeroSection = () => (
  <main className="min-h-screen overflow-hidden bg-[#faf9f6] text-[#20251f]">
    <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
      <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
        <span className="flex size-10 items-center justify-center rounded-xl bg-[#26392f] text-white">
          <Building2 size={20} />
        </span>
        <span className="text-xl">ImobTech</span>
      </Link>
      <nav className="hidden items-center gap-8 text-sm text-[#626a62] md:flex">
        <a className="transition hover:text-[#26392f]" href="#sobre">Sobre nós</a>
        <a className="transition hover:text-[#26392f]" href="#experiencia">A experiência</a>
      </nav>
      <Link
        to="/demo"
        className="inline-flex items-center gap-2 rounded-full bg-[#26392f] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#354c3f]"
      >
        Acessar demo <ArrowRight size={16} />
      </Link>
    </header>

    <section id="sobre" className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-10 md:pb-28 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:pt-16">
      <div className="max-w-xl">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dfe4dc] bg-white/70 px-4 py-2 text-sm text-[#58675b]">
          <Sparkles size={15} /> Tecnologia para o mercado imobiliário
        </span>
        <h1 className="text-5xl leading-[1.08] font-semibold tracking-[-0.05em] text-balance sm:text-6xl lg:text-7xl">
          Encontrar um novo lar pode ser <span className="text-[#71846f]">mais simples.</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-8 text-[#687068]">
          Estamos criando uma experiência digital mais clara e acolhedora para quem busca o próximo lugar para chamar de casa.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link
            to="/demo"
            className="inline-flex items-center gap-2 rounded-full bg-[#26392f] px-6 py-4 font-medium text-white transition hover:bg-[#354c3f]"
          >
            Conheça nosso demo <ArrowRight size={18} />
          </Link>
          <a href="#experiencia" className="rounded-full px-5 py-4 font-medium text-[#526052] transition hover:bg-[#eef0e9]">
            Saiba mais
          </a>
        </div>
        <div className="mt-12 flex items-center gap-3 text-sm text-[#687068]">
          <MapPin size={17} className="text-[#71846f]" />
          <span>Uma nova forma de viver o mercado imobiliário</span>
        </div>
      </div>

      <div id="experiencia" className="relative mx-auto w-full max-w-xl">
        <div className="absolute -left-8 top-12 size-32 rounded-full bg-[#e6e9df] blur-3xl" />
        <div className="absolute -right-6 bottom-8 size-40 rounded-full bg-[#e9e2d4] blur-3xl" />
        <div className="relative aspect-[4/4.2] overflow-hidden rounded-[2rem] border border-[#e7e8e1] bg-gradient-to-br from-[#e7e9df] via-[#f2f0e9] to-[#e8e1d4] p-4 shadow-[0_30px_80px_-40px_rgba(38,57,47,0.35)] sm:aspect-[4/3.5]">
          <div className="flex h-full flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-[#aeb7a7] bg-white/25 text-center">
          </div>
          <div className="absolute bottom-8 left-8 flex items-center gap-3 rounded-2xl bg-white/90 px-4 py-3 shadow-lg backdrop-blur">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#edf0e9] text-[#526b56]">
              <House size={19} />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#303a31]">Seu próximo capítulo</p>
              <p className="text-xs text-[#788176]">Começa com o lugar certo</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <footer className="border-t border-[#e9e9e2]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-[#858a82] sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <span>ImobTech — tecnologia e cuidado em cada escolha.</span>
        <span>Um novo jeito de encontrar seu lugar.</span>
      </div>
    </footer>
  </main>
)

export default HeroSection
