import { useMemo } from 'react'
import products from '../data/products.json'

function useProducts(category = 'all') {
  return useMemo(() => {
    if (category === 'all') {
      return products
    }

    return products.filter((product) => product.category === category)
  }, [category])
}

export default useProducts