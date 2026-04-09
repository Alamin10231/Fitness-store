function ProductFilter({ value, onChange }) {
  return (
    <label className="mb-3 inline-flex items-center gap-2 text-sm">
      Category
      <select
        className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm outline-none"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="all">All</option>
        <option value="weights">Weights</option>
        <option value="cardio">Cardio</option>
        <option value="accessories">Accessories</option>
      </select>
    </label>
  )
}

export default ProductFilter