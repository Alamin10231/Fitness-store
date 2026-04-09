function Button({ children, type = 'button', onClick }) {
  return (
    <button
      className="rounded-full bg-lime-400 px-4 py-2 text-sm font-bold text-black transition hover:bg-lime-500"
      type={type}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Button