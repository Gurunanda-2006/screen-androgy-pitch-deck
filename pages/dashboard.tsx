import { useState } from 'react'
import { useRouter } from 'next/router'
import { Folder, Clock, Search, LogOut } from 'lucide-react'
import Image from 'next/image'

export default function Dashboard() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')

  const templates = [
    {
      id: 'movie-pitch',
      title: 'Movie Pitch Deck',
      folder: 'film pitch deck',
      tags: ['professional', 'pitch'],
      thumbnail: '/film pitch deck/1.png',
      gradient: 'from-green-600 to-green-800'
    },
    {
      id: 'film-analysis',
      title: 'Film Analysis',
      folder: 'film festival pitch deck',
      tags: ['academic', 'analysis'],
      thumbnail: '/film festival pitch deck/1.png',
      gradient: 'from-green-700 to-green-900'
    },
  ]

  const recentPresentations = [
    { title: 'Sample Pitch Deck', date: 'Apr 4, 2025' },
    { title: 'Movie Analysis', date: 'Apr 2, 2025' }
  ]

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <div className="w-64 glass-morphism border-r border-slate-200/50 flex flex-col z-10 shadow-xl shadow-slate-200/50">
        <div className="p-8">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="p-2.5 bg-white rounded-xl shadow-sm border border-slate-100 group-hover:rotate-6 transition-transform duration-300">
              <Image src="/logo.png" alt="Logo" width={24} height={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">Screen Pitch</h1>
          </div>
        </div>

        <div className="px-6 mb-8">
          <div className="flex items-center gap-3 p-3 bg-white/40 rounded-2xl border border-white/60 shadow-sm transition-all hover:shadow-md cursor-default">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-200 to-slate-100 flex items-center justify-center shadow-inner">
              <span className="text-lg">👤</span>
            </div>
            <div className="overflow-hidden">
              <p className="font-semibold text-slate-800 text-sm truncate uppercase tracking-wider">Guest User</p>
              <p className="text-[10px] text-emerald-600 font-bold tracking-widest uppercase">Premium Plan</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-6">
          <div>
            <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Main Menu</p>
            <div className="space-y-1">
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold bg-emerald-600 text-white rounded-xl shadow-lg shadow-emerald-200 transition-all active:scale-95">
                <svg className="w-5 h-5 opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Dashboard
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-600 hover:bg-white/60 hover:text-emerald-600 rounded-xl transition-all duration-200 group">
                <div className="w-5 h-5 rounded-lg bg-slate-200 group-hover:bg-emerald-100 transition-colors" />
                My Profile
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-600 hover:bg-white/60 hover:text-emerald-600 rounded-xl transition-all duration-200 group">
                <div className="w-5 h-5 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all">⚙️</div>
                Settings
              </button>
            </div>
          </div>
        </nav>

        <div className="p-6">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-500 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all duration-200">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px]">
        <div className="max-w-7xl mx-auto p-12 animate-fade-in">
          {/* My Presentations */}
          <div className="mb-16">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">My Studio</h2>
                <div className="flex items-center gap-4 text-slate-500">
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-white rounded-full border border-slate-200 text-xs font-semibold shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> 12 Presentatons
                  </div>
                  <p className="text-sm">Manage your professional pitch decks</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors" size={18} />
                  <input
                    type="text"
                    placeholder="Search studio..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 pr-6 py-3 bg-white border border-slate-200 rounded-2xl w-80 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 shadow-sm transition-all"
                  />
                </div>
                <button
                  onClick={() => router.push('/create')}
                  className="px-8 py-3 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition-all font-bold shadow-xl shadow-slate-200 active:scale-95 flex items-center gap-3"
                >
                  <span className="text-xl">+</span> New Pitch
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {recentPresentations.map((pres, idx) => (
                <div key={idx} className="group relative bg-white border border-slate-100 rounded-3xl p-6 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer overflow-hidden shadow-sm">
                  <div className="flex items-center justify-center aspect-[4/3] bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl mb-6 relative overflow-hidden group-hover:from-emerald-50 group-hover:to-emerald-100 transition-colors">
                    <Folder size={48} className="text-slate-300 group-hover:text-emerald-400 transition-colors duration-300 relative z-10" />
                    <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-400/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-lg mb-1 group-hover:text-emerald-700 transition-colors">{pres.title}</h4>
                    <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                      <Clock size={12} />
                      {pres.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Templates */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-baseline gap-4">
                <h3 className="text-2xl font-bold text-slate-900">Premium Templates</h3>
                <span className="text-sm text-slate-400 font-medium tracking-tight">Hand-crafted professional designs</span>
              </div>
              <button
                onClick={() => router.push('/templates')}
                className="px-5 py-2 bg-white text-slate-600 hover:text-emerald-600 rounded-xl border border-slate-200 font-bold text-sm transition-all flex items-center gap-2 shadow-sm hover:shadow-md"
              >
                Explore More
                <span>→</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {templates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => router.push(`/template/${template.folder}`)}
                  className="group relative cursor-pointer bg-white rounded-[2rem] shadow-sm hover:shadow-3xl transition-all duration-500 overflow-hidden border border-slate-100"
                >
                  <div className="relative h-[22rem] overflow-hidden">
                    <div className="absolute inset-0">
                      <Image
                        src={template.thumbnail}
                        alt={template.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>

                    <div className={`absolute inset-0 bg-gradient-to-br ${template.gradient} opacity-80 mix-blend-multiply group-hover:opacity-60 transition-opacity`}></div>

                    <div className="absolute inset-0 flex items-center justify-center p-12">
                      <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white/30 backdrop-blur-[2px] transform -rotate-2 group-hover:rotate-0 transition-all duration-500">
                        <Image
                          src={template.thumbnail}
                          alt={template.title}
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>

                    <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black/60 to-transparent">
                      <h3 className="text-4xl font-black text-white leading-tight">{template.title}</h3>
                      <div className="mt-4 flex gap-2">
                        {template.tags.map((tag, idx) => (
                          <span key={idx} className="text-[10px] px-3 py-1 bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full font-black uppercase tracking-widest">
                            {tag}
                          </span>
                        ))}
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
