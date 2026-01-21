import { useRouter } from 'next/router'
import { ArrowLeft } from 'lucide-react'
import Image from 'next/image'

export default function AllTemplates() {
  const router = useRouter()

  // All templates using different slides from both folders
  const templates = [
    { 
      id: 1, 
      title: 'Movie Pitch Deck', 
      folder: 'film pitch deck', 
      slides: [1, 2, 3, 4],
      tags: ['professional', 'pitch'],
      gradient: 'from-green-600 to-green-800'
    },
    { 
      id: 2, 
      title: 'Film Analysis', 
      folder: 'film festival pitch deck', 
      slides: [1, 2, 3, 4],
      tags: ['academic', 'analysis'],
      gradient: 'from-green-700 to-green-900'
    },
    { 
      id: 3, 
      title: 'Character Breakdown', 
      folder: 'film pitch deck', 
      slides: [5, 6, 7, 8],
      tags: ['character', 'development'],
      gradient: 'from-emerald-600 to-emerald-800'
    },
    { 
      id: 4, 
      title: 'Cinematography Deck', 
      folder: 'film festival pitch deck', 
      slides: [5, 6, 7, 8],
      tags: ['cinematography', 'visuals'],
      gradient: 'from-teal-600 to-teal-800'
    },
    { 
      id: 5, 
      title: 'Sound Design Pitch', 
      folder: 'film pitch deck', 
      slides: [9, 10, 11, 12],
      tags: ['audio', 'sound'],
      gradient: 'from-green-700 to-green-900'
    },
    { 
      id: 6, 
      title: 'Color Grading Guide', 
      folder: 'film festival pitch deck', 
      slides: [9, 10, 11, 12],
      tags: ['color', 'post-production'],
      gradient: 'from-lime-600 to-lime-800'
    },
    { 
      id: 7, 
      title: 'Production Design', 
      folder: 'film pitch deck', 
      slides: [13, 14, 15, 16],
      tags: ['design', 'art'],
      gradient: 'from-green-600 to-green-800'
    },
    { 
      id: 8, 
      title: 'Script Breakdown', 
      folder: 'film festival pitch deck', 
      slides: [13, 14, 15, 1],
      tags: ['screenplay', 'writing'],
      gradient: 'from-emerald-700 to-emerald-900'
    },
    { 
      id: 9, 
      title: 'Crew & Talent Deck', 
      folder: 'film pitch deck', 
      slides: [17, 18, 19, 20],
      tags: ['crew', 'casting'],
      gradient: 'from-teal-700 to-teal-900'
    },
    { 
      id: 10, 
      title: 'VFX & Post Pipeline', 
      folder: 'film pitch deck', 
      slides: [2, 8, 14, 21],
      tags: ['vfx', 'post-production'],
      gradient: 'from-green-800 to-green-950'
    },
    { 
      id: 11, 
      title: 'Lighting Design', 
      folder: 'film festival pitch deck', 
      slides: [3, 7, 11, 15],
      tags: ['lighting', 'cinematography'],
      gradient: 'from-lime-700 to-lime-900'
    },
    { 
      id: 12, 
      title: 'Editing Workflow', 
      folder: 'film festival pitch deck', 
      slides: [4, 8, 12, 2],
      tags: ['editing', 'post-production'],
      gradient: 'from-emerald-600 to-emerald-800'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <Image src="/logo.png" alt="Logo" width={28} height={28} />
          <h1 className="text-xl font-bold">All Templates</h1>
          <span className="text-sm text-gray-600 bg-primary-50 px-3 py-1 rounded-full">
            {templates.length} templates
          </span>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Film Production Templates</h2>
          <p className="text-gray-600">Professional templates for every stage of film production</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <div
              key={template.id}
              onClick={() => router.push(`/template-preview/${template.id}`)}
              className="group cursor-pointer bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Template Preview */}
              <div className="relative h-56 overflow-hidden">
                {/* Background Image with blur */}
                <div className="absolute inset-0">
                  <Image 
                    src={`/${template.folder}/${template.slides[0]}.png`} 
                    alt={template.title}
                    fill
                    className="object-cover filter blur-sm opacity-30"
                  />
                </div>
                
                {/* Green Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${template.gradient} opacity-90`}></div>
                
                {/* Slide Preview */}
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="relative w-full h-full rounded-lg overflow-hidden shadow-2xl border-2 border-white/20">
                    <Image 
                      src={`/${template.folder}/${template.slides[0]}.png`} 
                      alt={template.title}
                      fill
                      className="object-contain filter blur-[2px] group-hover:blur-0 transition-all duration-300"
                    />
                  </div>
                </div>
                
                {/* Title Overlay */}
                <div className="absolute inset-0 flex items-end p-5">
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">{template.title}</h3>
                </div>
              </div>
              
              {/* Template Info */}
              <div className="p-4 bg-white">
                <div className="flex flex-wrap gap-2">
                  {template.tags.map((tag, idx) => (
                    <span key={idx} className="text-xs px-3 py-1 bg-primary-50 text-primary-700 rounded-full font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">4 slides</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
