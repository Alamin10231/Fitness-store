import testimonials from '../data/testimonials.json'
import avatar1 from '../assets/images/man(5) 1.png'
import avatar2 from '../assets/images/man(5) 1 (1).png'
import avatar3 from '../assets/images/man(5) 1 (2).png'
import avatar4 from '../assets/images/man(5) 1 (3).png'
import avatar5 from '../assets/images/man(5) 1 (4).png'
import avatar6 from '../assets/images/man(5) 1 (5).png'

const avatarImages = [avatar1, avatar2, avatar3, avatar4, avatar5, avatar6]

function Testimonials() {
  const starString = (rating) => {
    const filledStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    return Array.from({ length: 5 }).map((_, index) => {
      if (index < filledStars) {
        return '★'
      }

      if (hasHalfStar && index === filledStars) {
        return '★'
      }

      return '★'
    })
  }

  return (
    <section className="rounded-4xl bg-[#f4f4f4] px-2 pb-2 pt-1 sm:px-4 sm:pb-4">
      <div className="mb-4 px-2 sm:px-1">
        <h2 className="text-[1.65rem] font-medium leading-tight text-black sm:text-[2rem]">What Our Clients Are Saying</h2>
        <p className="mt-1 text-sm text-black/75 sm:text-[0.95rem]">Real Stories, Real Results — Hear From Our Athletes</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 xl:gap-5">
        {testimonials.map((review) => (
          <article className="rounded-3xl bg-black px-5 pb-5 pt-6 text-white shadow-[0_14px_30px_rgba(0,0,0,0.15)]" key={review.id}>
            <h3 className="text-[1rem] font-medium text-white">{review.title}</h3>
            <p className="mt-3 text-[0.7rem] leading-4 text-white/78">{review.body}</p>

            <div className="mt-6 flex items-end justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  className="h-11 w-11 rounded-full border border-white/15 object-cover shadow-[0_8px_16px_rgba(0,0,0,0.2)]"
                  src={avatarImages[review.id - 1] || avatarImages[0]}
                  alt={review.name}
                />
                <div>
                  <p className="text-[0.95rem] font-medium leading-none text-white">{review.name}</p>
                  <p className="mt-1 text-[0.72rem] text-white/65">{review.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-[0.68rem] leading-none text-[#f4c542]">
                {starString(review.rating).map((star, index) => (
                  <span key={`${review.id}-star-${index}`}>{star}</span>
                ))}
                <span className="ml-1 text-white/70">({review.rating})</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Testimonials