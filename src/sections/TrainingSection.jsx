import trainerImage from '../assets/images/portrait-anime-character-doing-fitness-exercising(2) 1.png'

function TrainingSection() {
  return (
    <section className="relative overflow-hidden rounded-4xl bg-white px-2 pb-2 pt-1 sm:px-4 sm:pb-4">
      <div className="mb-3 px-2 sm:px-1">
        <h2 className="text-[1.65rem] font-medium leading-tight text-black sm:text-[2rem]">Train Like a Champion</h2>
        <p className="mt-1 text-sm text-black/75 sm:text-[0.95rem]">Unleash Your Power with Expert Boxing Training</p>
      </div>

      <div className="relative overflow-hidden rounded-4xl bg-black p-3 text-white sm:p-4 lg:p-5">
        <div className="absolute right-8 top-2 hidden gap-1.5 lg:flex">
          {Array.from({ length: 3 }).map((_, index) => (
            <span key={`dec-${index}`} className="h-3 w-1.5 rounded-full bg-white/20" />
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-[290px_1fr] lg:gap-8">
          <div className="overflow-hidden rounded-[1.2rem] border-4 border-[#1ea7ff] bg-[#79a9c7] shadow-[0_18px_40px_rgba(0,0,0,0.28)]">
            <img className="h-full w-full object-cover" src={trainerImage} alt="Boxing trainer" />
          </div>

          <div className="grid gap-5 lg:grid-cols-2 lg:gap-10">
            <div className="space-y-6">
              <div>
                <h3 className="text-[1.05rem] font-medium text-white">Training Focus Areas:</h3>
              </div>

              <article className="space-y-1.5">
                <h4 className="text-[0.98rem] font-medium text-white/95">Strength &amp; Conditioning</h4>
                <p className="max-w-88 text-[0.82rem] leading-5 text-white/60">
                  Develop knockout power with a mix of strength training and explosive movements.
                </p>
              </article>

              <article className="space-y-1.5">
                <h4 className="text-[0.98rem] font-medium text-white/95">Speed &amp; Agility</h4>
                <p className="max-w-88 text-[0.82rem] leading-5 text-white/60">
                  Sharpen your reflexes and footwork with dynamic drills that improve speed and coordination.
                </p>
              </article>

              <article className="space-y-1.5">
                <h4 className="text-[0.98rem] font-medium text-white/95">Endurance Training</h4>
                <p className="max-w-88 text-[0.82rem] leading-5 text-white/60">
                  Boost your stamina with high-intensity circuits that keep you fighting strong till the final round.
                </p>
              </article>
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div className="space-y-6 pt-0 lg:pt-8">
                <h3 className="text-[1.05rem] font-medium text-white">Why Train With Us:</h3>

                <article className="space-y-1.5">
                  <h4 className="text-[0.98rem] font-medium text-white/95">Expert Coaches</h4>
                  <p className="max-w-88 text-[0.82rem] leading-5 text-white/60">
                    Our experienced boxing trainers have worked with amateur and professional athletes, ensuring you get the best training tailored to your goals.
                  </p>
                </article>

                <article className="space-y-1.5">
                  <h4 className="text-[0.98rem] font-medium text-white/95">Flexible Programs</h4>
                  <p className="max-w-88 text-[0.82rem] leading-5 text-white/60">
                    Whether you're a beginner or seasoned boxer, we offer flexible programs that fit your schedule and needs.
                  </p>
                </article>
              </div>

              <div className="flex items-center gap-4">
                <button className="rounded-full bg-[#63c33d] px-8 py-3 text-base font-semibold text-white shadow-[0_10px_22px_rgba(99,195,61,0.32)]" type="button">
                  Punch Now
                </button>
                <button
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-dashed border-[#63c33d] text-[#63c33d]"
                  type="button"
                  aria-label="Play training video"
                >
                  ▶
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrainingSection