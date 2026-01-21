import { useState } from 'react'
import { useRouter } from 'next/router'
import { ArrowLeft, Download, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

export default function TemplatePreviewById() {
  const router = useRouter()
  const { id } = router.query
  
  const [currentSlide, setCurrentSlide] = useState(0)

  // All 23 templates data
  const templatesData: Record<string, any> = {
    '1': { title: 'Cinema Exhibition', folder: 'cinema', slides: [14, 15, 16, 17], ext: 'jpg' },
    '2': { title: 'Documentary Pitch', folder: 'Documentary PitchDeck', slides: [1, 2, 3, 4], ext: 'jpg' },
    '3': { title: 'Documentary Production', folder: 'Documentary PitchDeck', slides: [5, 6, 7, 8], ext: 'jpg' },
    '4': { title: 'Documentary Funding', folder: 'Documentary PitchDeck', slides: [9, 10, 11, 12], ext: 'jpg' },
    '5': { title: 'Festival Submission', folder: 'film festival pitch deck', slides: [1, 2, 3, 4], ext: 'png' },
    '6': { title: 'Festival Strategy', folder: 'film festival pitch deck', slides: [5, 6, 7, 8], ext: 'png' },
    '7': { title: 'Festival Marketing', folder: 'film festival pitch deck', slides: [9, 10, 11, 12], ext: 'png' },
    '8': { title: 'Feature Film Pitch', folder: 'film pitch deck', slides: [1, 2, 3, 4], ext: 'png' },
    '9': { title: 'Story & Vision', folder: 'film pitch deck', slides: [5, 6, 7, 8], ext: 'png' },
    '10': { title: 'Director\'s Vision', folder: 'film pitch deck', slides: [9, 10, 11, 12], ext: 'png' },
    '11': { title: 'Production Plan', folder: 'film pitch deck', slides: [13, 14, 15, 16], ext: 'png' },
    '12': { title: 'Budget & Schedule', folder: 'film pitch deck', slides: [17, 18, 19, 20], ext: 'png' },
    '13': { title: 'Production Proposal', folder: 'Film production proposal', slides: [10, 11, 12, 13], ext: 'jpg' },
    '14': { title: 'Sponsorship Package', folder: 'Film sponsorship proposal', slides: [2, 3, 4, 5], ext: 'jpg' },
    '15': { title: 'Indie Film Concept', folder: 'Indie Film Pitch Deck', slides: [1, 2, 3, 4], ext: 'jpg' },
    '16': { title: 'Indie Story Arc', folder: 'Indie Film Pitch Deck', slides: [5, 6, 7, 8], ext: 'jpg' },
    '17': { title: 'Indie Cast & Crew', folder: 'Indie Film Pitch Deck', slides: [9, 10, 11, 12], ext: 'jpg' },
    '18': { title: 'Indie Financing', folder: 'Indie Film Pitch Deck', slides: [13, 14, 15, 16], ext: 'jpg' },
    '19': { title: 'Indie Distribution', folder: 'Indie Film Pitch Deck', slides: [17, 18, 19, 20], ext: 'jpg' },
    '20': { title: 'Post-Production Workflow', folder: 'Post-Production Bringing Film to Life', slides: [1, 2, 3, 4], ext: 'png' },
    '21': { title: 'Film Screening Event', folder: 'screening', slides: [18, 19, 20, 21], ext: 'jpg' },
    '22': { title: 'Short Film Pitch', folder: 'short film proposal', slides: [6, 7, 8, 9], ext: 'jpg' },
    '23': { title: 'Streaming Distribution', folder: 'streaming', slides: [1, 5, 6, 7], ext: 'mixed' },
  }

  const template = templatesData[id as string]
  
  if (!id || !template) {
    return <div className="p-8">Loading...</div>
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % template.slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + template.slides.length) % template.slides.length)
  }

  // Handle mixed extensions
  const getImagePath = (slideNum: number) => {
    if (template.ext === 'mixed') {
      if (slideNum === 1) return `/${template.folder}/${slideNum}.jpg`
      return `/${template.folder}/${slideNum}.png`
    }
    return `/${template.folder}/${slideNum}.${template.ext}`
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
              {template.slides.length} slides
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
              src={getImagePath(template.slides[currentSlide])}
              alt={`Slide ${currentSlide + 1}`}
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
          {template.slides.map((slideNum: number, idx: number) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`relative flex-shrink-0 w-32 h-20 rounded border-2 transition-all ${
                currentSlide === idx 
                  ? 'border-primary-500 ring-2 ring-primary-200 scale-105' 
                  : 'border-gray-200 hover:border-gray-400'
              }`}
            >
              <Image
                src={getImagePath(slideNum)}
                alt={`Thumbnail ${idx + 1}`}
                fill
                className="object-cover rounded"
              />
              {currentSlide === idx && (
                <div className="absolute inset-0 bg-primary-500 bg-opacity-10 rounded"></div>
              )}
              <span className="absolute bottom-1 right-1 bg-black bg-opacity-70 text-white text-xs px-2 py-0.5 rounded font-medium">
                {idx + 1}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
