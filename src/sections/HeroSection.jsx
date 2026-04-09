
import { NavLink, useNavigate } from 'react-router-dom'
import heroBackground from '../assets/images/body.png'
import sectionBackground from '../assets/vector/Subtract.png'
import sideShape from '../assets/vector/Vector 3.svg'
import powerText from '../assets/images/powertext.png'
import logo from '../assets/icons/icon.png'
import yoga1 from '../assets/icons/yoga(1) 1.png'
import yoga2 from '../assets/icons/yoga(1) 2.png'
import yoga3 from '../assets/icons/yoga(1) 3.png'


function HeroSection() {
  const navigate = useNavigate()


  return (
    <section className="overflow-hidden rounded-4xl bg-white">
      <div
        className="rounded-4xl bg-cover bg-center p-3   text-white md:p-10 md:pt-12"
        style={{ backgroundImage: `url(${sectionBackground})` }}
      >
        <div className="flex items-center justify-between  pt-6 ">
          <button
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#7ec316] text-white shadow-[0_0_0_2px_#fff_inset] md:h-18 md:w-18 md:-mt-14 lg:h-20 lg:w-20 relative md:-top-2 md:-left-10"
            type="button"
            aria-label="Brand logo"
          >
            <img className="h-10 w-10 object-contain" src={logo} alt="Brand logo" />
          </button>

          <div className="flex-1">
            <div className="hidden items-center justify-between gap-4 pl-8 md:-mt-18 md:flex">
              <div className="flex w-full max-w-140 items-center gap-6 rounded-full border-2 border-white/90  px-6 py-2.5 text-sm text-white">
                <NavLink to="/" end className="transition hover:text-[#7ec316]">
                  Home
                </NavLink>
                <span className="transition hover:text-[#7ec316]">Our gym location</span>
                <span className="h-5 w-px bg-white/50" />
                <label className="ml-auto flex min-w-44 items-center justify-between rounded-full border border-white/15 bg-white/20 px-4 py-1.5 text-white/90">
                  <input
                    type="text"
                    placeholder="Search"
                    className="w-full bg-transparent text-sm placeholder:text-white/70 focus:outline-none"
                  />
                  <span className="pl-2 text-base">⌕</span>
                </label>
              </div>

              <button
                className="shrink-0 rounded-full bg-[#7ec316] px-12 py-4 text-lg md:text-2xl font-black tracking-wide text-white"
                type="button"
                onClick={() => navigate('/register')}
              >
                Register
              </button>
            </div>

            <div className="pl-2 md:hidden">
              <div className="flex items-center gap-2 rounded-full border border-white/35  px-2.5 py-2 text-sm">
                <label className="flex flex-1 items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-white/80">
                  <span className="text-base">⌕</span>
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full bg-transparent placeholder:text-white/60 focus:outline-none"
                  />
                </label>
                <button
                  className="rounded-full bg-[#7ec316] px-4 py-2 font-bold text-black"
                  type="button"
                  onClick={() => navigate('/register')}
                >
                  Register
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 grid gap-3 lg:grid-cols-[240px_1fr]  ">
          <aside className="relative top-[125px] hidden h-130 w-61 overflow-hidden lg:block -ml-6">
            <img alt="Green side panel" className="absolute inset-0 h-full w-full object-fill" src={sideShape} />
            <div className="relative z-10 flex h-full flex-col px-4 pt-40 text-white ">
              <p className="mb-5 text-[1.05rem] font-black uppercase tracking-wide">Our Specialty</p>
              <div className="grid gap-3">
                <div className="flex items-center gap-3 rounded-[1.35rem] border border-white/45 bg-white/10 px-3.5 py-4 backdrop-blur-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/45 text-lg font-black p-1">
                    <img src={yoga1} alt="Yoga 1" />
                  </div>
                  <span className="text-[0.95rem] font-semibold">Ground running</span>
                </div>
                <div className="flex items-center gap-3 rounded-[1.35rem] border border-white/45 bg-white/10 px-3.5 py-4 backdrop-blur-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/45 text-lg font-black p-1">
                    <img src={yoga2} alt="Yoga 2" />
                  </div>
                  <span className="text-[0.95rem] font-semibold">Yoga Assistance</span>
                </div>
                <div className="flex items-center gap-3 rounded-[1.35rem] border border-white/45 bg-white/10 px-3.5 py-4 backdrop-blur-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/45 text-lg font-black p-1">
                    <img src={yoga3} alt="Yoga 3" />
                  </div>
                  <span className="text-[0.95rem] font-semibold">Personal Trainer</span>
                </div>
              </div>
            </div>
          </aside>

          <div className="relative overflow-hidden rounded-4xl  px-3 pb-5 pt-14 text-white md:px-5 md:pt-12">
            <div className="absolute left-4 top-6 hidden text-sm font-semibold text-white/80 md:block">
              Follow On:
              <span className="ml-3 tracking-[0.25em]">f  ⓘ  x  in</span>
            </div>

            <div className="absolute right-5 top-7 hidden gap-1.5 md:grid">
              {Array.from({ length: 4 }).map((_, row) => (
                <div className="flex gap-1.5" key={`dot-row-${row}`}>
                  {Array.from({ length: 3 }).map((__, col) => (
                    <span key={`dot-${row}-${col}`} className="h-2.5 w-2.5 rounded-full bg-white/25" />
                  ))}
                </div>
              ))}
            </div>

            <div className="grid items-end gap-5 ">
              <div className="order-2 lg:order-2">
                <div className="relative mx-auto h-80 w-full max-w-260 overflow-hidden rounded-4xl  md:h-130">
                  <img
                    alt="Fitness athletes"
                    className="absolute inset-0 h-full w-full object-fit opacity-100"
                    src={heroBackground}
                  />

                  <div className="absolute inset-0 bg-linear-to-r from-black/30 via-black/10 to-black/60" />

                  <div className="absolute inset-x-4 bottom-8 space-y-2 md:inset-x-8 md:bottom-12">
                    <div className="flex justify-end">
                      <img
                        alt="Power text"
                        className="h-auto w-[min(92%,780px)] object-contain"
                        src={powerText}
                      />
                    </div>
                    <div className="h-1 bg-sky-500" />
                    <div className="flex items-center gap-3 pt-4">
                      <button className="rounded-full border border-white/75 bg-white/10 px-7 py-4 text-base font-medium uppercase tracking-wide text-white backdrop-blur-sm">
                        Shop now
                      </button>
                      <button className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-white/10 text-xl text-white backdrop-blur-sm">
                        ⌖
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-3 lg:hidden">
                <div className="relative overflow-hidden rounded-[1.7rem] bg-[#7ec316] p-4 text-white">
                  <img alt="Green side panel" className="absolute inset-0 h-full w-full object-fill" src={sideShape} />
                  <div className="relative z-10">
                    <div className="mb-3 text-lg font-black uppercase tracking-wide">Our Specialty</div>
                    <div className="grid gap-3">
                      <div className="flex items-center gap-3 rounded-[1.2rem] border border-white/45 bg-white/10 px-3 py-3 backdrop-blur-sm">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/45 text-base font-black">
                          ⚊
                        </div>
                        <span className="text-sm font-semibold">Ground running</span>
                      </div>
                      <div className="flex items-center gap-3 rounded-[1.2rem] border border-white/45 bg-white/10 px-3 py-3 backdrop-blur-sm">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/45 text-base font-black">
                          ☌
                        </div>
                        <span className="text-sm font-semibold">Yoga Assistance</span>
                      </div>
                      <div className="flex items-center gap-3 rounded-[1.2rem] border border-white/45 bg-white/10 px-3 py-3 backdrop-blur-sm">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/45 text-base font-black">
                          ⌁
                        </div>
                        <span className="text-sm font-semibold">Personal Trainer </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection