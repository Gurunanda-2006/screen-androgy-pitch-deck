import { useState } from 'react'
import { useRouter } from 'next/router'
import { ArrowLeft, Loader2 } from 'lucide-react'
import Image from 'next/image'

export default function Create() {
  const router = useRouter()
  const [topic, setTopic] = useState('')
  const [colorPreference, setColorPreference] = useState('')
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    if (!topic.trim()) {
      alert('Please enter a topic or logline')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, colorPreference })
      })

      const data = await response.json()

      if (data.error) {
        alert(data.error)
        setLoading(false)
        return
      }

      router.push({
        pathname: '/preview',
        query: { slides: JSON.stringify(data.slides) }
      })
    } catch (error) {
      alert('Failed to generate pitch deck')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm animate-fade-in">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-600"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
            <div className="p-1.5 bg-slate-50 rounded-lg border border-slate-100 shadow-sm animate-float">
              <Image src="/logo.png" alt="Logo" width={20} height={20} />
            </div>
            <h1 className="text-xl font-bold text-slate-800">Create Pitch Deck</h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 animate-slide-up">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center flex-shrink-0 animate-scale-in">
              <span className="text-2xl">🎬</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Generate Your Pitch Deck</h2>
              <p className="text-gray-600">
                Enter your movie idea, logline, or pitch topic and let AI create a professional presentation for you.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Topic / Logline <span className="text-red-500">*</span>
              </label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="E.g., A thriller about a detective uncovering a conspiracy in a dystopian future..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                rows={4}
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Color Tone / Theme (Optional)
              </label>
              <input
                type="text"
                value={colorPreference}
                onChange={(e) => setColorPreference(e.target.value)}
                placeholder="E.g., Dark blue and gold, Neon cyberpunk, Minimalist monochrome..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                disabled={loading}
              />
            </div>

            <div className="bg-gradient-to-br from-primary-50 to-green-50 border border-primary-200 rounded-xl p-6">
              <h3 className="font-semibold text-primary-900 mb-3 flex items-center gap-2">
                <span>✨</span> What you'll get:
              </h3>
              <ul className="text-sm text-primary-800 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary-600 mt-0.5">•</span>
                  <span>4-5 professionally designed slides</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-600 mt-0.5">•</span>
                  <span>AI-generated content tailored to your topic</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-600 mt-0.5">•</span>
                  <span>Cinematic neutral color palette</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-600 mt-0.5">•</span>
                  <span>Icon-enhanced visual elements</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-600 mt-0.5">•</span>
                  <span>Instant generation in under 30 seconds</span>
                </li>
              </ul>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleGenerate}
                disabled={loading || !topic.trim()}
                className="flex-1 bg-gradient-to-r from-primary-600 to-primary-700 text-white py-3 rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all font-medium disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Generating...
                  </>
                ) : (
                  <>
                    <span>🚀</span>
                    Generate Pitch Deck
                  </>
                )}
              </button>

              <button
                onClick={() => router.back()}
                disabled={loading}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>

        {loading && (
          <div className="mt-8 bg-white rounded-xl shadow-lg border border-gray-200 p-6 animate-pulse">
            <div className="flex items-center gap-4">
              <Loader2 className="animate-spin text-primary-600" size={24} />
              <div>
                <p className="font-medium text-gray-900">Creating your pitch deck...</p>
                <p className="text-sm text-gray-600">This will take about 20-30 seconds</p>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="h-2 bg-primary-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary-500 rounded-full animate-progress"></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
