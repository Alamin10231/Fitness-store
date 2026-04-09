import products from '../data/products.json'
import ProductGrid from '../components/product/ProductGrid.jsx'

function Speciality() {
  return (
    <section className="p-1">
      <h2 className="text-[2rem] font-semibold leading-tight text-black">Our Products</h2>
      <p className="mt-1 text-[0.95rem] text-black/80">Fuel Your Workouts with Protein-Packed Nutrition</p>
      <ProductGrid products={products} />
    </section>
  )
}

export default Speciality