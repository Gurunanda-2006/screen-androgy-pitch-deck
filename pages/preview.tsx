import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/router'
import { ArrowLeft, Download, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

interface Slide {
  title: string
  content: string[]
  backgroundColor: string
  textColor?: string
  icon?: string
}

export default function Preview() {
  const router = useRouter()
  const [slides, setSlides] = useState<Slide[]>([])
  const [currentSlide, setCurrentSlide] = useState(0)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    if (router.query.slides) {
      try {
        setSlides(JSON.parse(router.query.slides as string))
      } catch (e) { }
    }
  }, [router.query.slides])

  const handleDownload = async () => {
    if (slides.length === 0) return

    setDownloading(true)
    try {
      const response = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slides })
      })

      if (!response.ok) {
        throw new Error('PDF generation failed')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.style.display = 'none'
      a.href = url
      a.download = 'pitch-deck.pdf'
      document.body.appendChild(a)
      a.click()

      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)

      alert('✅ PDF downloaded successfully!')
    } catch (error) {
      console.error('Download error:', error)
      alert('❌ Failed to download PDF')
    }
    setDownloading(false)
  }

  if (slides.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Loading presentation...</p>
        </div>
      </div>
    )
  }

  const slide = slides[currentSlide]

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/dashboard')}
              className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-600"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="p-1.5 bg-slate-50 rounded-lg border border-slate-100 shadow-sm">
                <Image src="/logo.png" alt="Logo" width={20} height={20} />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-800">Your Pitch Deck</h1>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Slide {currentSlide + 1} of {slides.length}</p>
              </div>
            </div>
          </div>

          <button
            onClick={handleDownload}
            disabled={downloading}
            className="px-6 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all font-bold shadow-lg shadow-slate-200 active:scale-95 flex items-center gap-2 disabled:bg-slate-200 disabled:text-slate-400"
          >
            <Download size={18} />
            {downloading ? 'Generating PDF...' : 'Download PDF'}
          </button>
        </div>
      </div>

      {/* Slide Display */}
      <div className="flex items-center justify-center p-8" style={{ minHeight: 'calc(100vh - 150px)' }}>
        <div className="relative max-w-6xl w-full">
          {/* Navigation Arrows */}
          {currentSlide > 0 && (
            <button
              onClick={() => setCurrentSlide(prev => prev - 1)}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {currentSlide < slides.length - 1 && (
            <button
              onClick={() => setCurrentSlide(prev => prev + 1)}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          )}

          {/* Slide Content */}
          <div
            className="rounded-3xl shadow-2xl overflow-hidden border border-white/10 relative animate-scale-in"
            style={{
              aspectRatio: '16/9',
              backgroundColor: slide.backgroundColor
            }}
          >
            <div className="h-full flex flex-col justify-center px-16 py-12">
              <h2 className="text-6xl font-black mb-10 tracking-tight leading-tight text-white animate-slide-left">{slide.title}</h2>
              <div className="space-y-6">
                {slide.content.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-6 group opacity-0 animate-slide-up" style={{ animationDelay: `${(idx + 2) * 150}ms` }}>
                    <div className="w-3 h-3 rounded-full bg-white mt-3 flex-shrink-0 opacity-80"></div>
                    <p className="text-2xl font-medium tracking-wide leading-relaxed opacity-90 text-white">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide Branding */}
            <div className="absolute bottom-8 right-10 opacity-30">
              <div className="flex items-center gap-2 p-1.5 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                <Image src="/logo.png" alt="Logo" width={20} height={20} />
                <span className="text-[10px] font-black tracking-widest text-white uppercase">Screen Pitch</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-3 p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === currentSlide
              ? 'bg-white w-10'
              : 'bg-white/40 hover:bg-white/60'
              }`}
          />
        ))}
      </div>
    </div>
  )
}
