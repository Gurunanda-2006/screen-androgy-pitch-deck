import type { NextApiRequest, NextApiResponse } from 'next'

const colors = [
  '#15803d', // green-700
  '#16a34a', // green-600
  '#22c55e', // green-500
  '#14532d', // green-900
  '#166534', // green-800
]

const icons = ['🎬', '🎥', '📽️', '🎞️', '🎭', '⭐', '🌟', '💡', '🚀', '🎯']

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { topic, colorPreference } = req.body

  if (!topic) {
    return res.status(400).json({ error: 'Topic is required' })
  }

  const apiKey = process.env.GEMINI_API_KEY

  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured' })
  }

  try {
    const prompt = `Create a 5-slide pitch deck about: "${topic}"
${colorPreference ? `The user prefers this color theme: "${colorPreference}". ` : ''}
Return ONLY a valid JSON array with exactly 5 objects. Each object needs:
{
  "title": "Short Slide Title",
  "content": ["Point 1", "Point 2", "Point 3"],
  "backgroundColor": "Hex color code for slide background (use ${colorPreference || 'professional green tones'} but vary them slightly per slide for visual interest)",
  "textColor": "Hex color code for text that contrasts well with the background (usually #FFFFFF or #000000)",
  "icon": "A single representative emoji icon"
}

Make it professional and concise. Return ONLY the JSON array, nothing else.`

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`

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
      return res.status(500).json({
        error: `Gemini API error: ${response.status}`,
        details: errorData
      })
    }

    const data = await response.json()
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text

    if (!text) {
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
      return res.status(500).json({
        error: 'Failed to parse AI response',
        details: parseError.message
      })
    }

    if (!Array.isArray(slidesData) || slidesData.length === 0) {
      return res.status(500).json({
        error: 'Invalid response format',
        details: 'Expected array of slides'
      })
    }

    const slides = slidesData.slice(0, 5).map((slide: any, idx: number) => ({
      title: slide.title || 'Untitled Slide',
      content: Array.isArray(slide.content) ? slide.content : ['No content'],
      backgroundColor: slide.backgroundColor || colors[idx % colors.length],
      textColor: slide.textColor || '#FFFFFF',
      icon: slide.icon || icons[idx % icons.length]
    }))

    res.status(200).json({ slides })

  } catch (error: any) {
    res.status(500).json({
      error: 'Failed to generate pitch deck',
      details: error.message
    })
  }
}
