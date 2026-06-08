const Navbar = () => {
  return (
    <nav className="flex items-center justify-between py-6">

      <div className="text-3xl font-medium tracking-tighter">
        Area
      </div>

  
      <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
        <a href="#" className="hover:text-gray-500 transition-colors">Benefits</a>
        <a href="#" className="hover:text-gray-500 transition-colors">Specifications</a>
        <a href="#" className="hover:text-gray-500 transition-colors">How-to</a>
        <a href="#" className="hover:text-gray-500 transition-colors">Contact Us</a>
      </div>


      <button className="bg-[#4d5e2e] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#3b4823] transition-colors flex items-center gap-1">
        Learn More

        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </button>
    </nav>
  )
}

export default Navbar