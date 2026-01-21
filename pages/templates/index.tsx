import { useRouter } from 'next/router'
import { ArrowLeft } from 'lucide-react'
import Image from 'next/image'

export default function AllTemplates() {
  const router = useRouter()

  // All 27 templates from all folders
  const templates = [
    // Cinema - 4 images (1 template)
    { id: 1, title: 'Cinema Exhibition', folder: 'cinema', slides: [14, 15, 16, 17], ext: 'jpg', tags: ['cinema', 'exhibition'], gradient: 'from-green-600 to-green-800' },

    // Documentary - 13 images (3 templates)
    { id: 2, title: 'Documentary Pitch', folder: 'Documentary PitchDeck', slides: [1, 2, 3, 4], ext: 'jpg', tags: ['documentary', 'pitch'], gradient: 'from-green-700 to-green-900' },
    { id: 3, title: 'Documentary Production', folder: 'Documentary PitchDeck', slides: [5, 6, 7, 8], ext: 'jpg', tags: ['documentary', 'production'], gradient: 'from-emerald-600 to-emerald-800' },
    { id: 4, title: 'Documentary Funding', folder: 'Documentary PitchDeck', slides: [9, 10, 11, 12], ext: 'jpg', tags: ['documentary', 'funding'], gradient: 'from-teal-600 to-teal-800' },

    // Film Festival Pitch Deck - 15 images (3 templates)
    { id: 5, title: 'Festival Submission', folder: 'film festival pitch deck', slides: [1, 2, 3, 4], ext: 'png', tags: ['festival', 'submission'], gradient: 'from-green-700 to-green-900' },
    { id: 6, title: 'Festival Strategy', folder: 'film festival pitch deck', slides: [5, 6, 7, 8], ext: 'png', tags: ['festival', 'strategy'], gradient: 'from-lime-600 to-lime-800' },
    { id: 7, title: 'Festival Marketing', folder: 'film festival pitch deck', slides: [9, 10, 11, 12], ext: 'png', tags: ['festival', 'marketing'], gradient: 'from-emerald-700 to-emerald-900' },

    // Film Pitch Deck - 21 images (5 templates)
    { id: 8, title: 'Feature Film Pitch', folder: 'film pitch deck', slides: [1, 2, 3, 4], ext: 'png', tags: ['feature', 'pitch'], gradient: 'from-green-600 to-green-800' },
    { id: 9, title: 'Story & Vision', folder: 'film pitch deck', slides: [5, 6, 7, 8], ext: 'png', tags: ['story', 'vision'], gradient: 'from-teal-700 to-teal-900' },
    { id: 10, title: 'Director\'s Vision', folder: 'film pitch deck', slides: [9, 10, 11, 12], ext: 'png', tags: ['director', 'vision'], gradient: 'from-green-800 to-green-950' },
    { id: 11, title: 'Production Plan', folder: 'film pitch deck', slides: [13, 14, 15, 16], ext: 'png', tags: ['production', 'planning'], gradient: 'from-lime-700 to-lime-900' },
    { id: 12, title: 'Budget & Schedule', folder: 'film pitch deck', slides: [17, 18, 19, 20], ext: 'png', tags: ['budget', 'schedule'], gradient: 'from-emerald-600 to-emerald-800' },

    // Film Production Proposal - 4 images (1 template)
    { id: 13, title: 'Production Proposal', folder: 'Film production proposal', slides: [10, 11, 12, 13], ext: 'jpg', tags: ['production', 'proposal'], gradient: 'from-green-700 to-green-900' },

    // Film Sponsorship - 4 images (1 template)
    { id: 14, title: 'Sponsorship Package', folder: 'Film sponsorship proposal', slides: [2, 3, 4, 5], ext: 'jpg', tags: ['sponsorship', 'funding'], gradient: 'from-lime-600 to-lime-800' },

    // Indie Film - 22 images (5 templates)
    { id: 15, title: 'Indie Film Concept', folder: 'Indie Film Pitch Deck', slides: [1, 2, 3, 4], ext: 'jpg', tags: ['indie', 'concept'], gradient: 'from-green-600 to-green-800' },
    { id: 16, title: 'Indie Story Arc', folder: 'Indie Film Pitch Deck', slides: [5, 6, 7, 8], ext: 'jpg', tags: ['indie', 'story'], gradient: 'from-emerald-700 to-emerald-900' },
    { id: 17, title: 'Indie Cast & Crew', folder: 'Indie Film Pitch Deck', slides: [9, 10, 11, 12], ext: 'jpg', tags: ['indie', 'talent'], gradient: 'from-teal-700 to-teal-900' },
    { id: 18, title: 'Indie Financing', folder: 'Indie Film Pitch Deck', slides: [13, 14, 15, 16], ext: 'jpg', tags: ['indie', 'finance'], gradient: 'from-green-800 to-green-950' },
    { id: 19, title: 'Indie Distribution', folder: 'Indie Film Pitch Deck', slides: [17, 18, 19, 20], ext: 'jpg', tags: ['indie', 'distribution'], gradient: 'from-lime-700 to-lime-900' },

    // Post-Production - 4 images (1 template)
    { id: 20, title: 'Post-Production Workflow', folder: 'Post-Production Bringing Film to Life', slides: [1, 2, 3, 4], ext: 'png', tags: ['post-production', 'editing'], gradient: 'from-emerald-600 to-emerald-800' },

    // Screening - 4 images (1 template)
    { id: 21, title: 'Film Screening Event', folder: 'screening', slides: [18, 19, 20, 21], ext: 'jpg', tags: ['screening', 'event'], gradient: 'from-green-600 to-green-800' },

    // Short Film - 4 images (1 template)
    { id: 22, title: 'Short Film Pitch', folder: 'short film proposal', slides: [6, 7, 8, 9], ext: 'jpg', tags: ['short-film', 'pitch'], gradient: 'from-teal-600 to-teal-800' },

    // Streaming - 4 images (1 template)
    { id: 23, title: 'Streaming Distribution', folder: 'streaming', slides: [1, 5, 6, 7], ext: 'mixed', tags: ['streaming', 'digital'], gradient: 'from-lime-600 to-lime-800' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10 shadow-sm animate-fade-in">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="animate-float">
            <Image src="/logo.png" alt="Logo" width={28} height={28} />
          </div>
          <h1 className="text-xl font-bold">All Templates</h1>
          <span className="text-sm text-gray-600 bg-primary-50 px-3 py-1 rounded-full font-medium">
            {templates.length} templates
          </span>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6 animate-slide-left">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Film Production Templates</h2>
          <p className="text-gray-600">Professional templates for every stage of film production</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template, idx) => {
            const extension = template.ext === 'mixed' && template.slides[0] === 1 ? 'jpg' : template.ext === 'mixed' ? 'png' : template.ext
            const firstSlide = template.slides[0]

            return (
              <div
                key={template.id}
                onClick={() => router.push(`/template-preview/${template.id}`)}
                className={`group cursor-pointer bg-slate-900 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-800 opacity-0 animate-slide-up hover:-translate-y-3 hover:scale-[1.02] active:scale-95 shine-effect`}
                style={{ animationDelay: `${(idx % 9) * 100}ms` }}
              >
                {/* Full Bleed Template Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={`/${template.folder}/${firstSlide}.${extension}`}
                    alt={template.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Cinematic Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-80 group-hover:opacity-70 transition-opacity duration-500"></div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-5">
                    <div className="flex gap-1.5 mb-2 transform group-hover:-translate-y-1 transition-transform duration-500">
                      {template.tags.map((tag, idx) => (
                        <span key={idx} className="text-[9px] uppercase tracking-wider px-2 py-0.5 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded font-bold">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl font-black text-white leading-tight transition-all duration-500 group-hover:translate-x-1">
                      {template.title}
                    </h3>
                  </div>

                  {/* Play Hint */}
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-50 group-hover:scale-100">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30">
                      <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[8px] border-l-white border-b-[5px] border-b-transparent ml-0.5"></div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
