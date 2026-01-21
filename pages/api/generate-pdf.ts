import type { NextApiRequest, NextApiResponse } from 'next'
import { jsPDF } from 'jspdf'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { slides } = req.body

  if (!slides || !Array.isArray(slides)) {
    return res.status(400).json({ error: 'Slides data required' })
  }

  try {
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
      compress: true
    })

    const pageWidth = 297
    const pageHeight = 210
    const margin = 20

    slides.forEach((slide: any, index: number) => {
      if (index > 0) {
        pdf.addPage()
      }

      // Set background color
      pdf.setFillColor(slide.backgroundColor)
      pdf.rect(0, 0, pageWidth, pageHeight, 'F')

      let yPosition = margin + 20

      // Add icon if exists
      if (slide.icon) {
        pdf.setFontSize(40)
        pdf.text(slide.icon, margin, yPosition)
        yPosition += 20
      }

      // Add title
      pdf.setFontSize(36)
      pdf.setTextColor(255, 255, 255)
      pdf.setFont('helvetica', 'bold')
      
      const titleLines = pdf.splitTextToSize(slide.title, pageWidth - (margin * 2))
      pdf.text(titleLines, margin, yPosition)
      yPosition += (titleLines.length * 15) + 15

      // Add content points
      pdf.setFontSize(16)
      pdf.setFont('helvetica', 'normal')

      slide.content.forEach((point: string) => {
        // Add bullet point
        pdf.circle(margin + 2, yPosition - 2, 1.5, 'F')
        
        // Add text
        const textLines = pdf.splitTextToSize(point, pageWidth - (margin * 3) - 10)
        pdf.text(textLines, margin + 8, yPosition)
        yPosition += (textLines.length * 8) + 8
      })

      // Add branding
      pdf.setFontSize(8)
      pdf.setTextColor(255, 255, 255)
      pdf.setFont('helvetica', 'bold')
      pdf.text('SCREEN PITCH', pageWidth - margin - 30, pageHeight - 10)
    })

    // Generate PDF buffer
    const pdfBuffer = Buffer.from(pdf.output('arraybuffer'))

    // Set proper headers for PDF download
    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', 'attachment; filename="pitch-deck.pdf"')
    res.setHeader('Content-Length', pdfBuffer.length.toString())
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate')
    res.setHeader('Pragma', 'no-cache')
    res.setHeader('Expires', '0')

    res.status(200).send(pdfBuffer)

  } catch (error: any) {
    console.error('PDF generation error:', error)
    res.status(500).json({ 
      error: 'Failed to generate PDF',
      details: error.message 
    })
  }
}
