import { useState } from 'react'
import { useRouter } from 'next/router'
import { Folder, Clock, Search, LogOut } from 'lucide-react'
import Image from 'next/image'

export default function Dashboard() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')

  const templates = [
    // Old templates from film pitch deck and film festival pitch deck
    {
      id: 'movie-pitch',
      title: 'Movie Pitch Deck',
      folder: 'film pitch deck',
      tags: ['professional', 'pitch'],
      thumbnail: '/film pitch deck/1.png',
      gradient: 'from-green-600 to-green-800',
      isOldTemplate: true
    },
    {
      id: 'film-analysis',
      title: 'Film Analysis',
      folder: 'film festival pitch deck',
      tags: ['academic', 'analysis'],
      thumbnail: '/film festival pitch deck/1.png',
      gradient: 'from-green-700 to-green-900',
      isOldTemplate: true
    },
    // New templates
    {
      id: '7',
      title: 'Indie Film Pitch',
      folder: 'Indie Film Pitch Deck',
      tags: ['indie', 'pitch'],
      thumbnail: '/Indie Film Pitch Deck/1.jpg',
      gradient: 'from-green-600 to-green-800',
      isOldTemplate: false
    },
    {
      id: '12',
      title: 'Post-Production',
      folder: 'Post-Production Bringing Film to Life',
      tags: ['post-production', 'editing'],
      thumbnail: '/Post-Production Bringing Film to Life/1.png',
      gradient: 'from-emerald-600 to-emerald-800',
      isOldTemplate: false
    },
  ]

  const recentPresentations: any[] = []

  const handleTemplateClick = (template: any) => {
    if (template.isOldTemplate) {
      router.push(`/template/${template.folder}`)
    } else {
      router.push(`/template-preview/${template.id}`)
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-52 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200 animate-slide-left">
          <div className="flex items-center gap-3">
            <div className="animate-float">
              <Image src="/logo.png" alt="Logo" width={32} height={32} className="object-contain" />
            </div>
            <h1 className="text-lg font-bold">Screen Pitch AI</h1>
          </div>
        </div>

        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-xs">👤</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Not signed in</p>
              <p className="text-xs">Please log in</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <div className="space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium bg-gray-100 text-gray-900 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Home
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
              <div className="w-5 h-5 rounded-full bg-gray-300" />
              Profile
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
              <div className="w-5 h-5 flex items-center justify-center">⚙️</div>
              Settings
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {/* My Presentations */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">My Presentations</h3>
                <p className="text-gray-600">Create and manage your presentations</p>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search presentations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-72 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-between mb-4 animate-fade-in delay-200">
              <div className="flex items-center gap-2 text-gray-700">
                <Clock size={20} />
                <h4 className="font-semibold">Recent Presentations</h4>
              </div>
              <button
                onClick={() => router.push('/create')}
                className="px-6 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium shadow-sm active:scale-95"
              >
                + Create New
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {recentPresentations.map((pres, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all cursor-pointer opacity-0 animate-slide-up"
                  style={{ animationDelay: `${(idx + 3) * 100}ms` }}
                >
                  <div className="flex items-center justify-center h-32 bg-gray-100 rounded-lg mb-4 group-hover:bg-gray-200 transition-colors">
                    <Folder size={48} className="text-gray-400 group-hover:scale-110 transition-transform" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{pres.title}</h4>
                  <p className="text-xs text-gray-500">Updated {pres.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Templates */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Templates</h3>
              <button
                onClick={() => router.push('/templates')}
                className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
              >
                View All
                <span>→</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {templates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => handleTemplateClick(template)}
                  className="group cursor-pointer bg-slate-900 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-800 opacity-0 animate-slide-up hover:-translate-y-3 hover:scale-[1.02] active:scale-95 shine-effect"
                  style={{ animationDelay: `${(templates.indexOf(template) + 5) * 100}ms` }}
                >
                  {/* Full Bleed Template Image */}
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={template.thumbnail}
                      alt={template.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    {/* Cinematic Dark Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-70 transition-opacity duration-500"></div>

                    {/* Content Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end p-6">
                      <div className="flex gap-2 mb-3 transform group-hover:-translate-y-1 transition-transform duration-500">
                        {template.tags.map((tag, idx) => (
                          <span key={idx} className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-md font-bold">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-3xl font-black text-white leading-tight transition-all duration-500 group-hover:translate-x-2">
                        {template.title}
                      </h3>
                    </div>

                    {/* Play/Preview Hint on Hover */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-50 group-hover:scale-100">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30">
                        <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
