function Newsletter() {
  return (
    <section className="mt-2.5 rounded-4xl bg-black px-4 py-10 text-center text-white sm:px-6 sm:py-14">
      <p className="text-[0.95rem] font-medium text-white/90 sm:text-[1rem]">Join our community</p>
      <div className="relative mt-2 pr-10 inline-block">
        <h2 className="text-[1.9rem] font-semibold leading-tight sm:text-[2.5rem]">Subscribe to our newsletter</h2>
        <svg
          aria-hidden="true"
          className="absolute left-3/4 top-full mt-0 h-4 w-29 -translate-x-1/2 sm:w-34"
          viewBox="0 0 140 18"
          fill="none"
        >
          <path d="M8 10C34 2 96 2 132 8" stroke="#ff5a1f" strokeWidth="4" strokeLinecap="round" />
          <circle cx="6" cy="10" r="4" fill="#fff" />
          <circle cx="132" cy="8" r="3.5" fill="#fff" />
        </svg>
      </div>

      <p className="mx-auto mt-4 max-w-3xl text-[0.72rem] leading-5 text-white/68 sm:text-[0.85rem]">
        Join Our Community Of Fitness Enthusiasts And Athletes! By Subscribing To Our Newsletter, You'll Receive Expert
        Training Tips, Nutrition Guides, Exclusive Discounts, And The Latest News On Upcoming Events And Products.
      </p>

      <form
        className="mx-auto mt-5 flex max-w-150 items-center rounded-full border border-white/80 bg-transparent p-1.5 shadow-[0_0_0_1px_rgba(255,255,255,0.05)]"
        onSubmit={(event) => event.preventDefault()}
      >
        <input
          className="min-w-0 flex-1 rounded-full bg-transparent px-5 py-3 text-[0.95rem] text-white placeholder:text-white/70 focus:outline-none"
          placeholder="Enter Your Email"
          type="email"
        />

        <button
          className="shrink-0 rounded-full bg-white px-6 py-3 text-[0.75rem] font-semibold uppercase tracking-wide text-black"
          type="submit"
        >
          Subscribe
        </button>
      </form>
    </section>
  )
}

export default Newsletter