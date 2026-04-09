import { useState } from 'react'
import ProductGrid from '../components/product/ProductGrid.jsx'
import ProductFilter from '../components/product/ProductFilter.jsx'
import useProducts from '../hooks/useProducts.js'

function Products() {
  const [category, setCategory] = useState('all')
  const products = useProducts(category)

  return (
    <section className="min-h-[50vh] p-1">
      <h1 className="mb-2 text-3xl font-bold">Products</h1>
      <ProductFilter value={category} onChange={setCategory} />
      <ProductGrid products={products} />
    </section>
  )
}

export default Products