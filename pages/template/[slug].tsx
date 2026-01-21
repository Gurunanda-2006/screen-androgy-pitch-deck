import { useState } from 'react'
import { useRouter } from 'next/router'
import { ArrowLeft, Download, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

export default function TemplatePreview() {
  const router = useRouter()
  const { slug } = router.query
  
  const [currentSlide, setCurrentSlide] = useState(0)

  // Map folder names to display info - ONLY 4 SLIDES PER TEMPLATE
  const templateInfo: Record<string, { title: string; imageCount: number }> = {
    'film pitch deck': { title: 'Film Pitch Deck', imageCount: 4 },
    'film festival pitch deck': { title: 'Film Festival Pitch Deck', imageCount: 4 }
  }

  const template = templateInfo[slug as string]
  
  if (!slug || !template) {
    return <div className="p-8">Loading...</div>
  }

  // Only 4 slides
  const slides = [1, 2, 3, 4]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <Image src="/logo.png" alt="Logo" width={28} height={28} />
            <h1 className="text-xl font-bold">{template.title}</h1>
            <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
              {slides.length} slides
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Download size={18} />
              Download
            </button>
            <button 
              onClick={() => router.push('/create')}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Use Template
            </button>
          </div>
        </div>
      </div>

      {/* Main Preview Area */}
      <div className="flex items-center justify-center p-8 relative" style={{ minHeight: 'calc(100vh - 200px)' }}>
        {/* Previous Button */}
        <button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg transition-all z-10"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Slide Display */}
        <div className="bg-white rounded-lg shadow-2xl max-w-5xl w-full" style={{ aspectRatio: '16/9' }}>
          <div className="relative w-full h-full">
            <Image
              src={`/${slug}/${slides[currentSlide]}.png`}
              alt={`Slide ${slides[currentSlide]}`}
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg transition-all z-10"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Slide Thumbnails */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white rounded-lg shadow-xl p-4">
        <div className="flex gap-3">
          {slides.map((slideNum, idx) => (
            <button
              key={slideNum}
              onClick={() => setCurrentSlide(idx)}
              className={`relative flex-shrink-0 w-32 h-20 rounded border-2 transition-all ${
                currentSlide === idx 
                  ? 'border-primary-500 ring-2 ring-primary-200 scale-105' 
                  : 'border-gray-200 hover:border-gray-400'
              }`}
            >
              <Image
                src={`/${slug}/${slideNum}.png`}
                alt={`Thumbnail ${slideNum}`}
                fill
                className="object-cover rounded"
              />
              {currentSlide === idx && (
                <div className="absolute inset-0 bg-primary-500 bg-opacity-10 rounded"></div>
              )}
              <span className="absolute bottom-1 right-1 bg-black bg-opacity-70 text-white text-xs px-2 py-0.5 rounded font-medium">
                {slideNum}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
