function Container({ children }) {
  return (
    <div className="mx-auto my-2 max-w-[1180px] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_16px_40px_rgba(0,0,0,0.08)] md:my-5">
      {children}
    </div>
  )
}

export default Container