function Footer() {
  return (
    <footer className="mt-4 border-t border-black/15 bg-[#f2f2f2] px-4 pb-4 pt-6 md:px-6">
      <div className="grid grid-cols-1 gap-5 text-sm md:grid-cols-2 lg:grid-cols-4">
        <section>
          <h4 className="mb-2.5 text-lg font-medium text-black">About</h4>
          <p className="text-black/75">
            At MuscleForge, we believe in the power of dedication and hard work.
            Our mission is to provide you with the tools, resources, and community
            you need to build the body of your dreams.
          </p>
          <p className="mt-3 flex items-center gap-3 border-t border-black/15 pt-2 text-black">
            <span>Social Media:</span>
            <strong className="text-base">Fb</strong>
            <strong className="text-base">In</strong>
            <strong className="text-base">Tw</strong>
          </p>
        </section>
        <section>
          <h4 className="mb-2.5 text-lg font-medium text-black">Quick Links</h4>
          <p className="text-black/75">Home</p>
          <p className="text-black/75">Our gym location</p>
          <p className="text-black/75">Contact Us</p>
          <p className="text-black/75">Privacy policy</p>
        </section>
        <section>
          <h4 className="mb-2.5 text-lg font-medium text-black">Our Service</h4>
          <p className="text-black/75">Indoor gym</p>
          <p className="text-black/75">Outdoor gym</p>
          <p className="text-black/75">On ground gym</p>
          <p className="text-black/75">Yoga class</p>
        </section>
        <section>
          <h4 className="mb-2.5 text-lg font-medium text-black">Contact I nfo</h4>
          <p className="text-black/75">
            <strong>Mail:</strong> info@example.com
          </p>
          <p className="text-black/75">
            <strong>Call:</strong> +91 9876543210
          </p>
          <p className="text-black/75">
            <strong>Location:</strong> New York, 235 Lane, 10001
          </p>
          <p className="text-black/75">
            <strong>Time:</strong> Workout Hours: 5AM - 8PM
          </p>
        </section>
      </div>
      <div className="mx-auto mt-4 max-w-xs border-t border-black/15 pt-3 text-center text-sm text-black/75">
        websitename.com@2024 all right reserve
      </div>
    </footer>
  )
}

export default Footer