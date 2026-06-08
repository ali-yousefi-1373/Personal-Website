import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import BigPicture from './components/BigPicture'
import Pricing from './components/Pricing'
import Testimonial from './components/Testimonial'
import Steps from './components/Steps'
import Footer from './components/Footer'

function App() {
  return (
    <div className="font-sans text-gray-900 bg-[#FAFAFA]">
      {/* Container اصلی برای محدود کردن عرض محتوا در مانیتورهای بزرگ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Navbar />
        <Hero />
        <Features />
        <BigPicture />
        <Pricing />
        <Testimonial />
        <Steps />
        <Footer />
      </div>
    </div>
  )
}

export default App