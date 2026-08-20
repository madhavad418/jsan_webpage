import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'

const slides = [
  {
    title: "Geo Spatial Excellence,\nIT Innovation",
    description: "Our comprehensive GIS and IT solutions help organizations transform spatial data into actionable insights, delivering measurable business value.",
    cta: { label: 'Explore Our Services', href: '/services' },
  },
  {
    title: "Transforming Ideas\ninto Reality",
    description: "Partner with JSAN to unlock your organization's full potential with cutting-edge geospatial and IT consulting services.",
    cta: { label: 'See What We Do', href: '/services' },
  },
  {
    title: "People as a Service \n Global Recruitment Partner",
    description: "Connecting the right talent with the right opportunities worldwide.",
    cta: { label: 'Staffing Solutions', href: '/services/staffing-solutions' },
  },
  {
    title: "Program Management Excellence\n",
    description: "We enable efficient program planning, execution, and governance, ensuring alignment with business objectives and consistent delivery of results.",
    cta: { label: 'Program Management', href: '/services/program-management' },
  },
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(true)
  const [isPaused, setIsPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  // Visitors who ask for reduced motion get the still frame instead of the loop
  useEffect(() => {
    const query = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!query) return
    setReducedMotion(query.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const goToSlide = useCallback((index: number) => {
    setIsAnimating(false)
    setTimeout(() => {
      setCurrentSlide(index)
      setIsAnimating(true)
    }, 400)
  }, [])

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length)
  }, [currentSlide, goToSlide])

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length)
  }, [currentSlide, goToSlide])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      goToSlide((currentSlide + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [currentSlide, goToSlide, isPaused])

  return (
    <section className="relative min-h-screen pt-[44px] overflow-hidden" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
      {/* Background */}
      <div className="absolute inset-0">
        {reducedMotion ? (
          <img
            src="/pillars/hero-home.jpg"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
        ) : (
          <video
            className="w-full h-full object-cover"
            src="/pillars/273921_medium.mp4"
            poster="/pillars/hero-home.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        )}
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0050a9]/30 via-black/20 to-black/50" />

        {/* Tech pattern overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234a4a8a' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Slider Arrows - bottom center on mobile, sides on desktop */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-4 z-20 lg:hidden">
        <button
          onClick={prevSlide}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/20 text-white transition-all duration-300"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/20 text-white transition-all duration-300"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Desktop arrows - on sides */}
      <button
        onClick={prevSlide}
        className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/20 text-white transition-all duration-300"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-sm border border-white/20 text-white transition-all duration-300"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="relative z-10 max-w-7xl mx-auto px-6 min-h-screen flex flex-col items-center justify-center text-center">
        <h1
          className={`text-white text-[42px] md:text-[60px] lg:text-[76px] font-bold leading-[1.08] mb-8 whitespace-pre-line tracking-tight transition-all duration-[1000ms] ease-in-out ${isAnimating
            ? 'opacity-100 translate-x-0'
            : 'opacity-0 -translate-x-12'
            }`}
        >
          {slides[currentSlide].title}
        </h1>

        <p
          className={`text-white/85 text-xl md:text-2xl lg:text-[28px] leading-relaxed mb-10 max-w-3xl font-light transition-all duration-[1000ms] ease-in-out delay-150 ${isAnimating
            ? 'opacity-100 translate-x-0'
            : 'opacity-0 -translate-x-12'
            }`}
        >
          {slides[currentSlide].description}
        </p>

        {/* Calls to action */}
        <div
          className={`flex flex-col sm:flex-row items-center gap-4 transition-all duration-[1000ms] ease-in-out delay-300 ${isAnimating
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-6'
            }`}
        >
          <Link
            to={slides[currentSlide].cta.href}
            className="group inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-10px_rgba(0,212,255,0.8)]"
            style={{ background: 'linear-gradient(120deg, #012f62, #0055b4)' }}
          >
            {slides[currentSlide].cta.label}
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/60 hover:bg-white/20"
          >
            Talk to Our Team
          </Link>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentSlide}
            className={`h-1.5 rounded-full transition-all duration-500 ${index === currentSlide
              ? 'w-10 bg-[#00d4ff]'
              : 'w-4 bg-white/40 hover:bg-white/70'
              }`}
          >
            <span className="sr-only">{slide.cta.label}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
