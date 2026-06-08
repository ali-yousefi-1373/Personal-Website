const Hero = () => {
  return (
    <section className="pt-12 pb-20 flex flex-col items-center text-center">

      <h1 className="text-6xl md:text-[8rem] leading-none font-serif tracking-tight mb-16">
        Browse everything.
      </h1>
      

      <div className="relative w-full max-w-6xl aspect-[16/9] md:aspect-[21/9] bg-[#9eb084] rounded-[2rem] md:rounded-[3rem] flex items-end justify-center px-4">
         
                  <div className="w-[90%] md:w-[75%] h-[85%] bg-black/80 rounded-t-2xl md:rounded-t-3xl border-8 border-b-0 border-gray-800 flex flex-col items-center justify-center text-white p-6 shadow-2xl relative translate-y-4">
            <p className="text-xl font-bold mb-2">جایگاه عکس تبلت 📱</p>
            <p className="text-sm text-gray-400 text-center">
            </p>
         </div>

      </div>
    </section>
  )
}

export default Hero