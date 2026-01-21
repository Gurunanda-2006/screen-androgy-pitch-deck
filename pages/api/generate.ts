import type { NextApiRequest, NextApiResponse } from 'next'

const colors = [
  '#0f172a', // slate-900
  '#1e293b', // slate-800
  '#334155', // slate-700
  '#475569', // slate-600
  '#000000', // pure black
]

// Remove icons - they don't render well in PDFs
const icons = ['', '', '', '', '']

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { topic } = req.body

  if (!topic) {
    return res.status(400).json({ error: 'Topic is required' })
  }

  const apiKey = process.env.GEMINI_API_KEY

  if (!apiKey) {
    console.error('❌ API key missing in environment')
    return res.status(500).json({ error: 'API key not configured' })
  }


  try {
    const prompt = `Create a 5-slide pitch deck about: "${topic}"

Return ONLY a valid JSON array with exactly 5 objects. Each object needs:
{
  "title": "Short Slide Title",
  "content": ["Point 1", "Point 2", "Point 3"]
}

Make it professional and concise. Return ONLY the JSON array, nothing else.`

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro-latest:generateContent?key=${apiKey}`

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1500,
        }
      })
    })


    if (!response.ok) {
      const errorData = await response.text()
      console.error('❌ API Error Response:', errorData)
      return res.status(500).json({
        error: `Gemini API error: ${response.status}`,
        details: errorData
      })
    }

    const data = await response.json()

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text

    if (!text) {
      console.error('❌ No text in response')
      return res.status(500).json({
        error: 'No content generated',
        details: 'API returned empty response'
      })
    }


    // Clean response
    let cleanText = text.trim()
    cleanText = cleanText.replace(/```json\s*/g, '').replace(/```\s*/g, '')
    cleanText = cleanText.replace(/^[^[{]*/, '').replace(/[^}\]]*$/, '')

    let slidesData
    try {
      slidesData = JSON.parse(cleanText)
    } catch (parseError: any) {
      console.error('❌ JSON parse error:', parseError.message)
      console.error('Failed to parse:', cleanText.substring(0, 200))
      return res.status(500).json({
        error: 'Failed to parse AI response',
        details: parseError.message
      })
    }

    if (!Array.isArray(slidesData) || slidesData.length === 0) {
      console.error('❌ Invalid response format')
      return res.status(500).json({
        error: 'Invalid response format',
        details: 'Expected array of slides'
      })
    }

    // Add colors but NO icons
    const slides = slidesData.slice(0, 5).map((slide: any, idx: number) => ({
      title: slide.title || 'Untitled Slide',
      content: Array.isArray(slide.content) ? slide.content : ['No content'],
      backgroundColor: colors[idx % colors.length],
      icon: '' // No icon
    }))

    res.status(200).json({ slides })

  } catch (error: any) {
    console.error('❌ Full generation error:', error.message)
    if (error.stack) {
      console.error('Stack:', error.stack)
    }

    res.status(500).json({
      error: 'Failed to generate pitch deck',
      details: error.message
    })
  }
}
