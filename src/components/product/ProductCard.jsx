import Card from '../ui/Card.jsx'
import { formatCurrency } from '../../utils/helpers.js'
import productImage1 from '../../assets/images/1.png'
import productImage2 from '../../assets/images/2.png'
import productImage3 from '../../assets/images/3.png'
import productImage4 from '../../assets/images/4.png'
import productImage5 from '../../assets/images/5.png'
import productImage6 from '../../assets/images/6.png'

const productImages = [
  productImage1,
  productImage2,
  productImage3,
  productImage4,
  productImage5,
  productImage6,
]

function ProductCard({ product }) {
  const productImage = productImages[product.id - 1] || productImages[0]
  const rating = product.rating ?? 4

  return (
    <Card>
      <div className="flex h-full min-h-105 flex-col rounded-[1.8rem] bg-black p-3 text-white">
        <div className="flex aspect-square items-center justify-center overflow-hidden rounded-3xl bg-white/5">
          <img className="h-full w-full object-cover" src={productImage} alt={product.subtitle} />
        </div>

        <div className="mt-4 flex flex-1 flex-col justify-between gap-3 px-0.5 pb-0.5">
          <div>
            <h3 className="text-[0.95rem] font-medium leading-tight text-white/90">{product.subtitle}</h3>
          </div>

          <div className="flex items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="text-[1.05rem] font-semibold leading-none text-white">{formatCurrency(product.price)}</p>
              <div className="flex items-center gap-1 text-[0.72rem] leading-none">
                {Array.from({ length: 5 }).map((_, index) => (
                  <span key={`${product.id}-star-${index}`} className={index < rating ? 'text-[#69c43f]' : 'text-white/40'}>
                    ★
                  </span>
                ))}
              </div>
            </div>

            <button
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#69c43f] text-[1.55rem] font-light leading-none text-white"
              type="button"
              aria-label={`Add ${product.subtitle}`}
            >
              +
            </button>
          </div>
        </div>
      </div>
    </Card>
  )
}

export default ProductCard